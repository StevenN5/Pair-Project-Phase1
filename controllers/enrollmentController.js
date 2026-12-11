const { Enrollment, Course, Partner, Category, User } = require('../models');

class EnrollmentController {
  static async myEnrollments(req, res) {
    try {
      const isAdmin = req.session.role === 'Admin';
      const where = isAdmin ? {} : { UserId: req.session.userId };

      const enrollments = await Enrollment.findAll({
        where,
        include: [
          { model: User, attributes: ['id', 'email', 'role'] },
          {
            model: Course,
            include: [Partner, Category]
          }
        ],
        order: [['createdAt', 'DESC']]
      });

      res.render('enrollments/index', {
        title: isAdmin ? 'Semua Pendaftaran - EduCoding' : 'Riwayat Pendaftaran Saya - EduCoding',
        enrollments,
        isAdmin,
        error: req.query.error || null,
        success: req.query.success || null
      });
    } catch (error) {
      res.send(error);
    }
  }

  static async enrollCourse(req, res) {
    try {
      const CourseId = req.params.courseId;
      const UserId = req.session.userId;

      const course = await Course.findByPk(CourseId);
      if (!course) {
        return res.redirect('/courses?error=' + encodeURIComponent('Program tidak ditemukan.'));
      }

      const existing = await Enrollment.findOne({
        where: { UserId, CourseId }
      });

      if (existing) {
        return res.redirect('/courses?error=' + encodeURIComponent('Anda sudah terdaftar di program ini.'));
      }

      await Enrollment.create({
        UserId,
        CourseId,
        status: 'Enrolled'
      });

      res.redirect(
        '/enrollments?success=' +
        encodeURIComponent(
          `Berhasil mendaftar ke program "${course.name}"! Silakan tunggu konfirmasi dari pihak EduCoding serta informasi lebih lanjut dari pihak penyedia program.`
        )
      );
    } catch (error) {
      res.send(error);
    }
  }

  static async updateStatus(req, res) {
    try {
      const enrollment = await Enrollment.findByPk(req.params.id);
      if (!enrollment) {
        return res.redirect('/enrollments?error=' + encodeURIComponent('Data pendaftaran tidak ditemukan.'));
      }

      if (req.session.role !== 'Admin') {
        return res.redirect('/enrollments?error=' + encodeURIComponent('Akses ditolak. Hanya Admin yang dapat mengubah status.'));
      }

      await enrollment.update({ status: req.body.status });
      res.redirect('/enrollments?success=' + encodeURIComponent('Status pendaftaran berhasil diperbarui!'));
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        const messages = error.errors.map((el) => el.message).join(', ');
        return res.redirect('/enrollments?error=' + encodeURIComponent(messages));
      }
      res.send(error);
    }
  }
}

module.exports = EnrollmentController;