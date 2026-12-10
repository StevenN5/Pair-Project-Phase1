'use strict';

const { Model, Op } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Course extends Model {
    static associate(models) {
      Course.belongsTo(models.Partner, { foreignKey: 'PartnerId' });
      Course.belongsTo(models.Category, { foreignKey: 'CategoryId' });
      Course.hasMany(models.Enrollment, { foreignKey: 'CourseId' });
      Course.belongsToMany(models.User, {
        through: models.Enrollment,
        foreignKey: 'CourseId',
        otherKey: 'UserId'
      });
    }

    // Static method untuk mengambil data course dengan filter search & eager loading
    static async getCoursesWithDetails({ search = '', categoryId = '', partnerId = '' } = {}) {
      const where = {};

      if (search && search.trim()) {
        where[Op.or] = [
          { name: { [Op.iLike]: `%${search.trim()}%` } },
          { description: { [Op.iLike]: `%${search.trim()}%` } }
        ];
      }
      if (categoryId) {
        where.CategoryId = categoryId;
      }
      if (partnerId) {
        where.PartnerId = partnerId;
      }

      return Course.findAll({
        where,
        include: [sequelize.models.Partner, sequelize.models.Category],
        order: [['createdAt', 'DESC']]
      });
    }

    // Getter untuk ringkasan deskripsi program
    get shortDescription() {
      if (!this.description) return '-';
      return this.description.length > 140
        ? this.description.slice(0, 137) + '...'
        : this.description;
    }
  }

  Course.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: 'Nama program/kursus wajib diisi' }
        }
      },
      description: {
        type: DataTypes.TEXT,
        validate: {
          notEmpty: { msg: 'Deskripsi program wajib diisi' }
        }
      },
      PartnerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: { msg: 'Partner wajib dipilih' }
        }
      },
      CategoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: { msg: 'Metode belajar (Online/Offline) wajib dipilih' }
        }
      }
    },
    {
      sequelize,
      modelName: 'Course'
    }
  );

  return Course;
};
