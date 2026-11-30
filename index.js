require('dotenv').config();
if (!process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET is missing in .env');
}
const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const session = require('express-session');
const MySQLStoreFactory = require('express-mysql-session');
const flash = require('connect-flash');
const ExpressError = require('./utils/expressError.js');

const db = require('./config/db.js');
const requireAuth = require('./routes/auth.js');
const booksRouter = require('./routes/books.js');
const membersRouter = require('./routes/members.js');
const staffRouter = require('./routes/staff.js');
const circulationRouter = require('./routes/circulation.js');
const fineRouter = require('./routes/fine.js');
const dashboardRouter = require('./routes/dashboard.js');

const app = express();
const port = process.env.PORT || 4000;

// View engine setting
app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
// Serve the UI libraries with the application, including on campus networks without a CDN.
const vendorAssets = {
  bootstrap: 'bootstrap/dist',
  icons: 'bootstrap-icons/font',
  'dm-sans': '@fontsource/dm-sans/files',
  'dm-serif': '@fontsource/dm-serif-text/files',
};
for (const [url, directory] of Object.entries(vendorAssets)) {
  app.use('/vendor/' + url, express.static(path.join(__dirname, 'node_modules', directory)));
}
app.use(express.static(path.join(__dirname, 'public')));
app.get('/favicon.ico', (req, res) => res.status(204).end());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

// Database connection
db.getConnection()
  .then((connection) => {
    console.log('Connected to the MySQL database.');
    connection.release();
  })
  .catch((err) => {
    console.error('Database connection failed:', err.message);
  });

// session management
const MySQLStore = MySQLStoreFactory(session);
const sessionStore = new MySQLStore({}, db.pool);

app.use(
  session({
    key: 'lms-cookie',
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
    },
  }),
);

// Flash messages & guaranteed MySQL session flush before redirect
app.use(flash());
app.use((req, res, next) => {
  const origRedirect = res.redirect.bind(res);
  res.redirect = function (...args) {
    if (req.session && typeof req.session.save === 'function') {
      return req.session.save(() => origRedirect(...args));
    }
    return origRedirect(...args);
  };
  res.locals.requestPath = req.path;
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.warning = req.flash('warning');
  res.locals.info = req.flash('info');
  res.locals.currUser = req.session.staffId
    ? { id: req.session.staffId, name: req.session.staffName }
    : null;
  res.locals.locals = res.locals;
  next();
});

// Logout Back handler
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

// Route Handler
app.use('/staff', staffRouter);
app.use(requireAuth);
app.use('/books', booksRouter);
app.use('/members', membersRouter);
app.use('/circulation', circulationRouter);
app.use('/fine', fineRouter);
app.use('/fines', fineRouter);

app.use('/', dashboardRouter);

// All page Error Checking
app.all('/{*splat}', (req, res, next) => {
  next(new ExpressError(404, 'Page not found!'));
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = Number(err.status) || 500;
  res.status(status).render('error.ejs', { err });
});

// Server Listen
app.listen(port, '0.0.0.0', () => {
  console.log(`Server :: Online || http://localhost:${port}`);
});
