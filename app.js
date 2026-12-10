require('dotenv').config();

const express = require('express');
const path = require('path');
const session = require('express-session');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/sweetalert2', express.static(path.join(__dirname, 'node_modules/sweetalert2/dist')));

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'educoding_secret_dev',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      maxAge: 1000 * 60 * 60 * 24 // 1 hari
    }
  })
);

app.use((req, res, next) => {
  res.locals.currentUser = req.session.userId
    ? {
        userId: req.session.userId,
        email: req.session.email,
        role: req.session.role
      }
    : null;
  next();
});

app.use('/', routes);

app.listen(PORT, () => {
  console.log(`EduCoding server berjalan di http://localhost:${PORT}`);
});
