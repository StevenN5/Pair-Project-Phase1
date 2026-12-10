const { Course, Partner, Category, Enrollment } = require('../models');

class CourseController {
  static async listCourses(req, res) {
    try {
      const { search = '', categoryId = '', partnerId = '' } = req.query;
      let resolvedPartnerId = partnerId;

      let myPartner = null;
      if (req.session.role === 'Partner' && req.session.userId) {
        myPartner = await Partner.findOne({ where: { UserId: req.session.userId } });
        if (req.query.mine === '1' && myPartner) {
          resolvedPartnerId = myPartner.id;
        }
      }

      const [courses, categories, partners] = await Promise.all([
        Course.getCoursesWithDetails({
          search,
          categoryId,
          partnerId: resolvedPartnerId
        }),
        Category.findAll({ order: [['id', 'ASC']] }),
        Partner.findAll({ order: [['name', 'ASC']] })
      ]);

      let enrolledCourseIds = [];
      if (req.session.role === 'Student' && req.session.userId) {
        const myEnrollments = await Enrollment.findAll({
          where: { UserId: req.session.userId },
          attributes: ['CourseId']
        });
        enrolledCourseIds = myEnrollments.map((el) => el.CourseId);
      }

      res.render('courses/index', {
        title: 'Katalog Program - EduCoding',
        courses,
        categories,
        partners,
        myPartner,
        enrolledCourseIds,
        query: { search, categoryId, partnerId, mine: req.query.mine || '' },
        error: req.query.error || null,
        success: req.query.success || null
      });
    } catch (error) {
      res.send(error);
    }
  }

  static async showAddForm(req, res) {
    try {
      const categories = await Category.findAll({ order: [['id', 'ASC']] });
      const partners = req.session.role === 'Admin'
        ? await Partner.findAll({ order: [['name', 'ASC']] })
        : [];

      let myPartner = null;
      if (req.session.role === 'Partner') {
        myPartner = await Partner.findOne({ where: { UserId: req.session.userId } });
        if (!myPartner) {
          return res.redirect('/courses?error=' + encodeURIComponent('Profil Partner belum tersedia. Hubungi Admin.'));
        }
      }

      res.render('courses/form', {
        title: 'Tambah Program - EduCoding',
        course: null,
        categories,
        partners,
        myPartner,
        actionUrl: '/courses/add',
        error: req.query.error || null,
        success: null
      });
    } catch (error) {
      res.send(error);
    }
  }

  static async createCourse(req, res) {
    try {
      const { name, description, CategoryId, PartnerId } = req.body;
      let resolvedPartnerId = PartnerId;

      if (req.session.role === 'Partner') {
        const myPartner = await Partner.findOne({ where: { UserId: req.session.userId } });
        if (!myPartner) {
          return res.redirect('/courses?error=' + encodeURIComponent('Profil Partner tidak ditemukan.'));
        }
        resolvedPartnerId = myPartner.id;
      }

      await Course.create({
        name,
        description,
        CategoryId,
        PartnerId: resolvedPartnerId
      });

      res.redirect('/courses?success=' + encodeURIComponent('Program berhasil ditambahkan!'));
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        const messages = error.errors.map((el) => el.message).join(', ');
        return res.redirect('/courses/add?error=' + encodeURIComponent(messages));
      }
      res.send(error);
    }
  }

  static async showEditForm(req, res) {
    try {
      const course = await Course.findByPk(req.params.id, {
        include: [Partner, Category]
      });
      if (!course) {
        return res.redirect('/courses?error=' + encodeURIComponent('Program tidak ditemukan.'));
      }

      let myPartner = null;
      if (req.session.role === 'Partner') {
        myPartner = await Partner.findOne({ where: { UserId: req.session.userId } });
        if (!myPartner || course.PartnerId !== myPartner.id) {
          return res.redirect('/courses?error=' + encodeURIComponent('Anda tidak memiliki izin mengubah program ini.'));
        }
      }

      const categories = await Category.findAll({ order: [['id', 'ASC']] });
      const partners = req.session.role === 'Admin'
        ? await Partner.findAll({ order: [['name', 'ASC']] })
        : [];

      res.render('courses/form', {
        title: `Edit ${course.name} - EduCoding`,
        course,
        categories,
        partners,
        myPartner,
        actionUrl: `/courses/${course.id}/edit`,
        error: req.query.error || null,
        success: null
      });
    } catch (error) {
      res.send(error);
    }
  }

  static async updateCourse(req, res) {
    try {
      const course = await Course.findByPk(req.params.id);
      if (!course) {
        return res.redirect('/courses?error=' + encodeURIComponent('Program tidak ditemukan.'));
      }

      let resolvedPartnerId = req.body.PartnerId || course.PartnerId;
      if (req.session.role === 'Partner') {
        const myPartner = await Partner.findOne({ where: { UserId: req.session.userId } });
        if (!myPartner || course.PartnerId !== myPartner.id) {
          return res.redirect('/courses?error=' + encodeURIComponent('Anda tidak memiliki izin mengubah program ini.'));
        }
        resolvedPartnerId = myPartner.id;
      }

      await course.update({
        name: req.body.name,
        description: req.body.description,
        CategoryId: req.body.CategoryId,
        PartnerId: resolvedPartnerId
      });

      res.redirect('/courses?success=' + encodeURIComponent('Program berhasil diperbarui!'));
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        const messages = error.errors.map((el) => el.message).join(', ');
        return res.redirect(`/courses/${req.params.id}/edit?error=` + encodeURIComponent(messages));
      }
      res.send(error);
    }
  }

  static deleteCourse(req, res) {
    let deletedCourseName = '';

    Course.findByPk(req.params.id)
      .then((course) => {
        if (!course) {
          return res.redirect('/courses?error=' + encodeURIComponent('Program tidak ditemukan.'));
        }
        deletedCourseName = course.name;

        if (req.session.role === 'Partner') {
          return Partner.findOne({ where: { UserId: req.session.userId } }).then((myPartner) => {
            if (!myPartner || course.PartnerId !== myPartner.id) {
              return res.redirect('/courses?error=' + encodeURIComponent('Anda tidak memiliki izin menghapus program ini.'));
            }
            return course.destroy().then(() => {
              res.redirect('/courses?success=' + encodeURIComponent(`Program "${deletedCourseName}" berhasil dihapus!`));
            });
          });
        }

        return course.destroy().then(() => {
          res.redirect('/courses?success=' + encodeURIComponent(`Program "${deletedCourseName}" berhasil dihapus!`));
        });
      })
      .catch((error) => {
        res.send(error);
      });
  }
}

module.exports = CourseController;