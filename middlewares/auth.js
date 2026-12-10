function isLoggedIn(req, res, next) {
  if (!req.session.userId) {
    return res.redirect('/login?error=' + encodeURIComponent('Silakan login terlebih dahulu.'));
  }
  next();
}

function isGuest(req, res, next) {
  if (req.session.userId) {
    return res.redirect('/courses');
  }
  next();
}

function isAdmin(req, res, next) {
  if (req.session.role !== 'Admin') {
    return res.redirect('/courses?error=' + encodeURIComponent('Akses ditolak. Hanya Admin yang diizinkan.'));
  }
  next();
}

function isPartner(req, res, next) {
  if (req.session.role !== 'Partner') {
    return res.redirect('/courses?error=' + encodeURIComponent('Akses ditolak. Hanya Partner yang diizinkan.'));
  }
  next();
}

function isAdminOrPartner(req, res, next) {
  if (req.session.role !== 'Admin' && req.session.role !== 'Partner') {
    return res.redirect('/courses?error=' + encodeURIComponent('Akses ditolak.'));
  }
  next();
}

function isStudent(req, res, next) {
  if (req.session.role !== 'Student') {
    return res.redirect('/courses?error=' + encodeURIComponent('Fitur pendaftaran hanya untuk akun Student.'));
  }
  next();
}

module.exports = {
  isLoggedIn,
  isGuest,
  isAdmin,
  isPartner,
  isAdminOrPartner,
  isStudent
};
