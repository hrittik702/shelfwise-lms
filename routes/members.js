const express = require('express');
const router = express.Router({ mergeParams: true });
const wrapAsync = require('../utils/wrapAsync.js');
const db = require('../config/db.js');

function sanitizeMembersBackUrl(raw) {
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (value.startsWith('/members') && !value.startsWith('//')) {
    return value;
  }
  return '/members';
}

// List all members
router.get(
  '/',
  wrapAsync(async (req, res) => {
    const sql = `
      SELECT m.*,
             COUNT(i.issue_id) AS active_loans,
             (SELECT COALESCE(SUM(f.amount), 0)
              FROM fine f
              JOIN issue fi ON fi.issue_id = f.issue_id
              WHERE fi.member_id = m.member_id AND f.paid_status = 'unpaid') AS unpaid_fines
      FROM members m
      LEFT JOIN issue i ON i.member_id = m.member_id AND i.return_date IS NULL
      GROUP BY m.member_id
      ORDER BY m.member_id ASC
    `;
    const [members] = await db.query(sql);
    const initialQuery = typeof req.query.q === 'string' ? req.query.q : '';
    const initialType =
      typeof req.query.type === 'string' ? req.query.type : '';
    const initialStatus =
      typeof req.query.status === 'string' ? req.query.status : '';

    res.render('members/members.ejs', {
      members,
      initialQuery,
      initialType,
      initialStatus,
    });
  }),
);

// Registration form
router.get(
  '/new',
  wrapAsync(async (req, res) => {
    const backUrl = sanitizeMembersBackUrl(req.query.returnTo);
    res.render('members/new.ejs', { backUrl });
  }),
);

router.post(
  '/',
  wrapAsync(async (req, res) => {
    const { name, email, phone, member_type } = req.body;
    const sql = `INSERT INTO members (name, email, phone, member_type, join_date, status) VALUES (?, ?, ?, ?, CURDATE(), "active")`;
    await db.query(sql, [name, email, phone, member_type]);
    req.flash('success', `Member "${name}" registered.`);
    res.redirect('/members');
  }),
);

// View single member details (including active loans, eligibility, and relevant fines)
router.get(
  '/:member_id',
  wrapAsync(async (req, res) => {
    const member_id = Number(req.params.member_id);
    if (!Number.isSafeInteger(member_id) || member_id <= 0) {
      return res.status(400).send('Invalid member ID');
    }
    const sql = `
      SELECT m.*,
        (SELECT COUNT(*) FROM issue i WHERE i.member_id = m.member_id AND i.return_date IS NULL) AS active_loans,
        (SELECT COUNT(*) FROM issue i WHERE i.member_id = m.member_id) AS total_issues,
        (SELECT COALESCE(SUM(f.amount), 0) FROM fine f JOIN issue i ON i.issue_id = f.issue_id WHERE i.member_id = m.member_id AND f.paid_status = 'unpaid') AS unpaid_fines
      FROM members m
      WHERE m.member_id = ?
    `;
    const [rows] = await db.query(sql, [member_id]);
    const member = rows[0];
    if (!member) {
      return res.status(404).send('Member not found');
    }

    const [[activeLoans], [memberFines]] = await Promise.all([
      db.query(
        `SELECT i.issue_id, i.book_id, i.issue_date, i.due_date,
                DATEDIFF(CURDATE(), i.due_date) AS days_overdue,
                b.title AS book_title, b.author, b.isbn
         FROM issue i
         JOIN books b ON b.book_id = i.book_id
         WHERE i.member_id = ? AND i.return_date IS NULL
         ORDER BY i.due_date ASC`,
        [member_id],
      ),
      db.query(
        `SELECT f.fine_id, f.issue_id, f.amount, f.paid_status, f.paid_date,
                i.due_date, i.return_date,
                DATEDIFF(COALESCE(i.return_date, CURDATE()), i.due_date) AS days_overdue,
                b.book_id, b.title AS book_title, b.isbn
         FROM fine f
         JOIN issue i ON i.issue_id = f.issue_id
         JOIN books b ON b.book_id = i.book_id
         WHERE i.member_id = ?
         ORDER BY CASE WHEN f.paid_status = 'unpaid' THEN 0 ELSE 1 END, f.fine_id DESC`,
        [member_id],
      ),
    ]);

    const backUrl = sanitizeMembersBackUrl(req.query.returnTo);
    const backQuery =
      backUrl !== '/members' ? `returnTo=${encodeURIComponent(backUrl)}` : '';

    res.render('members/view.ejs', {
      member,
      activeLoans: activeLoans || [],
      memberFines: memberFines || [],
      backUrl,
      backQuery,
    });
  }),
);

// Update member form and POST
router.get(
  '/:member_id/update',
  wrapAsync(async (req, res) => {
    const member_id = Number(req.params.member_id);
    if (!Number.isSafeInteger(member_id) || member_id <= 0) {
      return res.status(400).send('Invalid member ID');
    }
    const [rows] = await db.query(`SELECT * FROM members WHERE member_id = ?`, [
      member_id,
    ]);
    if (!rows[0]) {
      return res.status(404).send('Member not found');
    }
    const backUrl = sanitizeMembersBackUrl(req.query.returnTo);
    const backQuery =
      backUrl !== '/members' ? `returnTo=${encodeURIComponent(backUrl)}` : '';

    res.render('members/update.ejs', {
      member: rows[0],
      backUrl,
      backQuery,
    });
  }),
);

router.post(
  '/:member_id/update',
  wrapAsync(async (req, res) => {
    const member_id = req.params.member_id;
    const sql = `UPDATE members SET name = ?, email = ?, phone = ?, member_type = ?, status = ? WHERE member_id = ?`;
    const { name, email, phone, member_type, status, returnTo } = req.body;
    await db.query(sql, [
      name,
      email,
      phone,
      member_type,
      status,
      member_id,
    ]);
    req.flash('success', `Member record updated.`);
    const safeReturn = sanitizeMembersBackUrl(returnTo);
    const suffix =
      safeReturn !== '/members'
        ? `?returnTo=${encodeURIComponent(safeReturn)}`
        : '';
    res.redirect(`/members/${member_id}${suffix}`);
  }),
);

// Member delete
router.post(
  '/:member_id/delete',
  wrapAsync(async (req, res) => {
    const member_id = Number(req.params.member_id);
    if (!Number.isSafeInteger(member_id) || member_id <= 0) {
      req.flash('error', 'Invalid member ID.');
      return res.redirect('/members');
    }
    const [loanRows] = await db.query(
      'SELECT COUNT(*) AS active FROM issue WHERE member_id = ? AND return_date IS NULL',
      [member_id],
    );
    if (loanRows[0] && loanRows[0].active > 0) {
      req.flash(
        'error',
        `Cannot delete member with ${loanRows[0].active} active loan(s).`,
      );
      return res.redirect(`/members/${member_id}`);
    }
    const [historyRows] = await db.query(
      'SELECT COUNT(*) AS total FROM issue WHERE member_id = ?',
      [member_id],
    );
    if (historyRows[0] && historyRows[0].total > 0) {
      req.flash(
        'error',
        `Cannot delete member referenced in ${historyRows[0].total} circulation record(s).`,
      );
      return res.redirect(`/members/${member_id}`);
    }
    await db.query('DELETE FROM members WHERE member_id = ?', [member_id]);
    req.flash('success', 'Member deleted successfully.');
    res.redirect('/members');
  }),
);

module.exports = router;
