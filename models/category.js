'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Category extends Model {
    static associate(models) {
      Category.hasMany(models.Course, { foreignKey: 'CategoryId' });
    }
  }

  Category.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: 'Nama kategori wajib diisi' },
          isIn: {
            args: [['Online', 'Offline']],
            msg: 'Kategori hanya boleh Online atau Offline'
          }
        }
      }
    },
    {
      sequelize,
      modelName: 'Category'
    }
  );

  return Category;
};
