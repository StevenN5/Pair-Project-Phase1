const { Partner, User, Course, sequelize } = require('../models');

class PartnerController {
  static async listPartners(req, res) {
    try {
      const partners = await Partner.findAll({
        include: [
          { model: User, attributes: ['id', 'email', 'role'] },
          { model: Course, attributes: ['id'] }
        ],
        order: [['id', 'ASC']]
      });

      res.render('partners/index', {
        title: 'Kelola Partner - EduCoding',
        partners,
        error: req.query.error || null,
        success: req.query.success || null
      });
    } catch (error) {
      res.send(error);
    }
  }

  static showAddForm(req, res) {
    res.render('partners/form', {
      title: 'Tambah Partner - EduCoding',
      partner: null,
      actionUrl: '/partners/add',
      isSelfProfile: false,
      error: req.query.error || null,
      success: null
    });
  }

  static async createPartner(req, res) {
    const t = await sequelize.transaction();
    try {
      const { email, password, name, website, description } = req.body;

      const newUser = await User.create(
        {
          email,
          password,
          role: 'Partner'
        },
        { transaction: t }
      );

      await Partner.create(
        {
          name,
          website,
          description,
          UserId: newUser.id
        },
        { transaction: t }
      );

      await t.commit();
      res.redirect('/partners?success=' + encodeURIComponent('Partner dan akun login berhasil dibuat!'));
    } catch (error) {
      await t.rollback();
      if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
        const messages = error.errors.map((el) => el.message).join(', ');
        return res.redirect('/partners/add?error=' + encodeURIComponent(messages));
      }
      res.send(error);
    }
  }

  static async showEditForm(req, res) {
    try {
      const partner = await Partner.findByPk(req.params.id, {
        include: [{ model: User, attributes: ['id', 'email'] }]
      });
      if (!partner) {
        return res.redirect('/partners?error=' + encodeURIComponent('Partner tidak ditemukan.'));
      }

      res.render('partners/form', {
        title: `Edit Partner ${partner.name} - EduCoding`,
        partner,
        actionUrl: `/partners/${partner.id}/edit`,
        isSelfProfile: false,
        error: req.query.error || null,
        success: null
      });
    } catch (error) {
      res.send(error);
    }
  }

  static async updatePartner(req, res) {
    try {
      const partner = await Partner.findByPk(req.params.id);
      if (!partner) {
        return res.redirect('/partners?error=' + encodeURIComponent('Partner tidak ditemukan.'));
      }

      await partner.update({
        name: req.body.name,
        website: req.body.website,
        description: req.body.description
      });

      res.redirect('/partners?success=' + encodeURIComponent('Data Partner berhasil diperbarui!'));
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        const messages = error.errors.map((el) => el.message).join(', ');
        return res.redirect(`/partners/${req.params.id}/edit?error=` + encodeURIComponent(messages));
      }
      res.send(error);
    }
  }

  static async deletePartner(req, res) {
    try {
      const partner = await Partner.findByPk(req.params.id);
      if (!partner) {
        return res.redirect('/partners?error=' + encodeURIComponent('Partner tidak ditemukan.'));
      }

      await User.destroy({ where: { id: partner.UserId } });
      res.redirect('/partners?success=' + encodeURIComponent('Partner berhasil dihapus!'));
    } catch (error) {
      res.send(error);
    }
  }

  static async showOwnProfile(req, res) {
    try {
      const partner = await Partner.findOne({
        where: { UserId: req.session.userId },
        include: [{ model: User, attributes: ['id', 'email'] }]
      });
      if (!partner) {
        return res.redirect('/courses?error=' + encodeURIComponent('Profil Partner tidak ditemukan.'));
      }

      res.render('partners/form', {
        title: 'Profil Partner Saya - EduCoding',
        partner,
        actionUrl: '/partner/profile',
        isSelfProfile: true,
        error: req.query.error || null,
        success: req.query.success || null
      });
    } catch (error) {
      res.send(error);
    }
  }

  static async updateOwnProfile(req, res) {
    try {
      const partner = await Partner.findOne({ where: { UserId: req.session.userId } });
      if (!partner) {
        return res.redirect('/courses?error=' + encodeURIComponent('Profil Partner tidak ditemukan.'));
      }

      await partner.update({
        name: req.body.name,
        website: req.body.website,
        description: req.body.description
      });

      res.redirect('/partner/profile?success=' + encodeURIComponent('Profil Partner berhasil diperbarui!'));
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        const messages = error.errors.map((el) => el.message).join(', ');
        return res.redirect('/partner/profile?error=' + encodeURIComponent(messages));
      }
      res.send(error);
    }
  }
}

module.exports = PartnerController;