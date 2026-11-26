const express = require('express');
const db = require('../config/db');
const wrapAsync = require('../utils/wrapAsync');

const router = express.Router();
const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'UTC' });
const shortDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

function circulationChart(today, period, events) {
  const bucketDays = period === 28 ? 7 : 1;
  const dailyMillis = 86400000;
  const start = Date.parse(`${today}T00:00:00Z`) - (period - 1) * dailyMillis;
  const buckets = Array.from({ length: period / bucketDays }, (_, index) => {
    const first = new Date(start + index * bucketDays * dailyMillis);
    const last = new Date(first.getTime() + (bucketDays - 1) * dailyMillis);
    return {
      label: bucketDays === 1 ? weekday.format(first) : shortDate.format(first),
      range: bucketDays === 1 ? shortDate.format(first) : `${shortDate.format(first)} – ${shortDate.format(last)}`,
      issued: 0,
      returned: 0,
    };
  });
  for (const event of events) {
    const date = Date.parse(`${event.event_day}T00:00:00Z`);
    const index = Math.floor((date - start) / (dailyMillis * bucketDays));
    if (buckets[index]) buckets[index][event.event_type] += Number(event.event_count);
  }
  const highest = Math.max(...buckets.flatMap((bucket) => [bucket.issued, bucket.returned]));
  const step = Math.max(1, Math.ceil(highest / 4));
  return { buckets, max: 4 * step, ticks: [4, 3, 2, 1, 0].map((value) => value * step), hasActivity: highest > 0 };
}

router.get('/', wrapAsync(async (req, res) => {
  const period = req.query.period === '28' ? 28 : 7;
  const [[stats]] = await db.query(`
    SELECT DATE_FORMAT(CURDATE(), '%Y-%m-%d') AS today,
           (SELECT COUNT(*) FROM books) AS titles,
           (SELECT COUNT(*) FROM members) AS members,
           COUNT(*) AS loans,
           COUNT(CASE WHEN due_date < CURDATE() THEN 1 END) AS overdue
    FROM issue WHERE return_date IS NULL
  `);
  const [[events], [recent]] = await Promise.all([
    db.query(`
      SELECT DATE_FORMAT(issue_date, '%Y-%m-%d') AS event_day, 'issued' AS event_type, COUNT(*) AS event_count
      FROM issue WHERE issue_date BETWEEN DATE_SUB(?, INTERVAL ? DAY) AND ? GROUP BY issue_date
      UNION ALL
      SELECT DATE_FORMAT(return_date, '%Y-%m-%d'), 'returned', COUNT(*)
      FROM issue WHERE return_date BETWEEN DATE_SUB(?, INTERVAL ? DAY) AND ? GROUP BY return_date
    `, [stats.today, period - 1, stats.today, stats.today, period - 1, stats.today]),
    db.query(`
      SELECT i.issue_id, i.book_id, i.member_id, b.title, m.name,
             DATE_FORMAT(COALESCE(i.return_date, i.issue_date), '%d %b %Y') AS activity_date,
             CASE WHEN i.return_date IS NOT NULL THEN 'Returned'
                  WHEN i.due_date < CURDATE() THEN 'Overdue' ELSE 'On loan' END AS status
      FROM issue i
      JOIN books b ON b.book_id = i.book_id
      JOIN members m ON m.member_id = i.member_id
      ORDER BY COALESCE(i.return_date, i.issue_date) DESC, i.issue_id DESC LIMIT 5
    `),
  ]);
  res.render('index.ejs', { stats, recent, period, chart: circulationChart(stats.today, period, events) });
}));

module.exports = router;
