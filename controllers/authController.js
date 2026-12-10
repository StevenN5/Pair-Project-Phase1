const { User } = require('../models');

class AuthController {
  static showRegister(req, res) {
    res.render('auth/register', {
      title: 'Daftar Akun - EduCoding',
      error: req.query.error || null,
      success: req.query.success || null
    });
  }

  static async register(req, res) {
    try {
      const { email, password, confirmPassword } = req.body;

      if (password !== confirmPassword) {
        return res.redirect('/register?error=' + encodeURIComponent('Konfirmasi password tidak cocok.'));
      }

      await User.create({
        email,
        password,
        role: 'Student'
      });

      res.redirect('/login?success=' + encodeURIComponent('Registrasi berhasil! Silakan login dengan akun Anda.'));
    } catch (error) {
      if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
        const messages = error.errors.map((el) => el.message).join(', ');
        return res.redirect('/register?error=' + encodeURIComponent(messages));
      }
      res.send(error);
    }
  }

  static showLogin(req, res) {
    res.render('auth/login', {
      title: 'Login - EduCoding',
      error: req.query.error || null,
      success: req.query.success || null
    });
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.redirect('/login?error=' + encodeURIComponent('Email dan password wajib diisi.'));
      }

      const user = await User.findOne({ where: { email } });
      if (!user || !user.verifyPassword(password)) {
        return res.redirect('/login?error=' + encodeURIComponent('Email atau password salah.'));
      }

      req.session.userId = user.id;
      req.session.email = user.email;
      req.session.role = user.role;

      res.redirect('/courses?success=' + encodeURIComponent(`Selamat datang kembali, ${user.email}!`));
    } catch (error) {
      res.send(error);
    }
  }

  static logout(req, res) {
    req.session.destroy((error) => {
      if (error) {
        return res.send(error);
      }
      res.redirect('/login?success=' + encodeURIComponent('Anda telah berhasil logout.'));
    });
  }
}

module.exports = AuthController;