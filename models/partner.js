'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Partner extends Model {
    static associate(models) {
      Partner.belongsTo(models.User, { foreignKey: 'UserId' });
      Partner.hasMany(models.Course, { foreignKey: 'PartnerId' });
    }

    get displayLocation() {
      return this.location || 'Indonesia';
    }
  }

  Partner.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: 'Nama partner wajib diisi' }
        }
      },
      website: {
        type: DataTypes.STRING,
        validate: {
          isUrlOrEmpty(value) {
            if (value && value.trim() !== '' && !/^https?:\/\/.+/i.test(value)) {
              throw new Error('Website harus diawali http:// atau https://');
            }
          }
        }
      },
      description: {
        type: DataTypes.STRING
      },
      location: {
        type: DataTypes.STRING,
        defaultValue: 'Indonesia'
      },
      UserId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: { msg: 'UserId wajib diisi' }
        }
      }
    },
    {
      sequelize,
      modelName: 'Partner'
    }
  );

  return Partner;
};
