const express = require('express');
const router = express.Router({ mergeParams: true });
const wrapAsync = require('../utils/wrapAsync.js');
const db = require('../config/db.js');

function sanitizeBooksBackUrl(raw) {
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (value.startsWith('/books') && !value.startsWith('//')) {
    return value;
  }
  return '/books';
}

// View All Books
router.get(
  '/',
  wrapAsync(async (req, res) => {
    const sql = `SELECT * FROM book_details`;
    const [books] = await db.query(sql);
    const initialView = req.query.view === 'shelf' ? 'shelf' : 'list';
    const initialQuery = typeof req.query.q === 'string' ? req.query.q : '';
    const initialCategory =
      typeof req.query.category === 'string' ? req.query.category : '';
    const initialAvailability =
      typeof req.query.availability === 'string' ? req.query.availability : '';

    res.render('books/books.ejs', {
      books,
      initialView,
      initialQuery,
      initialCategory,
      initialAvailability,
    });
  }),
);

// Add new Book
router.get(
  '/new',
  wrapAsync(async (req, res) => {
    const backUrl = sanitizeBooksBackUrl(req.query.returnTo);
    const [categories] = await db.query(
      `SELECT category_id, category_name
       FROM category
       ORDER BY category_name`,
    );
    res.render('books/new.ejs', { categories, backUrl });
  }),
);

// View single book
router.get(
  '/:book_id',
  wrapAsync(async (req, res) => {
    const bookId = Number(req.params.book_id);
    if (!Number.isSafeInteger(bookId) || bookId <= 0) {
      return res.status(400).send('Invalid book ID');
    }
    const sql = `SELECT * FROM book_details WHERE book_id = ?`;
    const [rows] = await db.query(sql, [bookId]);
    const book = rows[0];
    if (!book) {
      return res.status(404).send('Book not found');
    }
    const [activeLoans] = await db.query(
      `SELECT i.issue_id, i.member_id, i.issue_date, i.due_date,
              DATEDIFF(CURDATE(), i.due_date) AS days_overdue,
              m.name AS member_name, m.member_type, m.phone
       FROM issue i
       JOIN members m ON m.member_id = i.member_id
       WHERE i.book_id = ? AND i.return_date IS NULL
       ORDER BY i.due_date ASC`,
      [bookId],
    );
    const backUrl = sanitizeBooksBackUrl(req.query.returnTo);
    const backQuery =
      backUrl !== '/books' ? `returnTo=${encodeURIComponent(backUrl)}` : '';

    res.render('books/view.ejs', {
      book,
      activeLoans: activeLoans || [],
      backUrl,
      backQuery,
    });
  }),
);

// Book update form
router.get(
  '/:book_id/update',
  wrapAsync(async (req, res) => {
    try {
      const bookId = Number(req.params.book_id);
      if (!Number.isSafeInteger(bookId) || bookId <= 0) {
        return res.status(400).send('Invalid book ID');
      }
      const [bookRows] = await db.query(
        `SELECT * FROM books WHERE book_id = ?`,
        [bookId],
      );
      if (bookRows.length === 0) {
        return res.status(404).send('Book not found');
      }
      const book = bookRows[0];
      const [categories] = await db.query(
        `SELECT category_id, category_name
         FROM category
         ORDER BY category_name`,
      );
      const backUrl = sanitizeBooksBackUrl(req.query.returnTo);
      const backQuery =
        backUrl !== '/books' ? `returnTo=${encodeURIComponent(backUrl)}` : '';

      res.render('books/update.ejs', {
        book,
        categories,
        backUrl,
        backQuery,
      });
    } catch (err) {
      console.error('Error loading update form:', err);
      res.status(500).send('Unable to load the update form');
    }
  }),
);

// Delete book
router.post('/:book_id/delete', async (req, res, next) => {
  try {
    const book_id = req.params.book_id;
    const [rows] = await db.query(
      'SELECT COUNT(i.book_id) AS active_loans FROM issue i WHERE book_id = ? AND i.return_date IS NULL',
      [book_id],
    );
    if (rows[0].active_loans > 0) {
      req.flash(
        'warning',
        `Book cannot be deleted while ${rows[0].active_loans} ${rows[0].active_loans === 1 ? 'copy is' : 'copies are'} on loan.`,
      );
      req.session.save((err) => {
        if (err) return next(err);
        return res.redirect(`/books/${book_id}`);
      });
      return;
    }
    const [historyRows] = await db.query(
      'SELECT COUNT(i.book_id) AS history_count FROM issue i WHERE book_id = ?',
      [book_id],
    );
    if (historyRows[0].history_count > 0) {
      req.flash(
        'warning',
        `Book cannot be deleted because it is referenced in ${historyRows[0].history_count} circulation record(s).`,
      );
      req.session.save((err) => {
        if (err) return next(err);
        return res.redirect(`/books/${book_id}`);
      });
      return;
    }
    await db.query(`DELETE FROM books WHERE book_id = ?`, [book_id]);
    req.flash('success', 'Book deleted from catalog.');
    res.redirect('/books');
  } catch (err) {
    req.flash('error', `${err.code || 'Unable to delete book.'}`);
    res.redirect('/books');
  }
});

// Book Update
router.post(
  '/:book_id/update',
  wrapAsync(async (req, res) => {
    const book_id = req.params.book_id;
    const {
      isbn,
      title,
      author,
      publisher,
      pub_year,
      category_id,
      total_copies,
      returnTo,
    } = req.body;
    const [issuedRows] = await db.query(
      'SELECT COUNT(*) AS active FROM issue WHERE book_id = ? AND return_date IS NULL',
      [book_id],
    );
    const activeLoans = issuedRows[0] ? Number(issuedRows[0].active) || 0 : 0;
    const parsedTotal = Number(total_copies);
    if (!Number.isInteger(parsedTotal) || parsedTotal < activeLoans) {
      req.flash(
        'error',
        `Total copies cannot be less than the ${activeLoans} ${activeLoans === 1 ? 'copy' : 'copies'} currently on loan.`,
      );
      return res.redirect(`/books/${book_id}/update`);
    }
    const newAvailable = Math.max(0, parsedTotal - activeLoans);
    const sql = `UPDATE books SET isbn = ?, title = ?, author = ?, publisher = ?, pub_year = ?, category_id = ?, total_copies = ?, available_copies = ? WHERE book_id = ?`;
    await db.query(sql, [
      isbn,
      title,
      author,
      publisher,
      pub_year,
      category_id,
      parsedTotal,
      newAvailable,
      book_id,
    ]);
    req.flash('success', `Book details updated.`);
    const safeReturn = sanitizeBooksBackUrl(returnTo);
    const suffix =
      safeReturn !== '/books'
        ? `?returnTo=${encodeURIComponent(safeReturn)}`
        : '';
    res.redirect(`/books/${book_id}${suffix}`);
  }),
);

// Add new Book
router.post(
  '/',
  wrapAsync(async (req, res) => {
    const { isbn, title, author, publisher, pub_year, total_copies } = req.body;
    let resolvedCategoryId = req.body.category_id;
    if (resolvedCategoryId === 'other' && req.body.new_category_name) {
      const [categoryResult] = await db.query(
        `INSERT INTO category (category_name) VALUES (?)`,
        [req.body.new_category_name.trim()],
      );
      resolvedCategoryId = categoryResult.insertId;
    }
    const sql = `INSERT INTO books (isbn, title, author, publisher, pub_year, category_id, total_copies, available_copies) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    await db.query(sql, [
      isbn,
      title,
      author,
      publisher,
      pub_year,
      resolvedCategoryId,
      total_copies,
      total_copies,
    ]);
    req.flash('success', `"${title}" added to the catalog.`);
    res.redirect('/books');
  }),
);

module.exports = router;
