'use strict';

const { Model } = require('sequelize');
const bcrypt = require('bcryptjs');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasOne(models.Partner, { foreignKey: 'UserId' });
      User.hasMany(models.Enrollment, { foreignKey: 'UserId' });
      User.belongsToMany(models.Course, {
        through: models.Enrollment,
        foreignKey: 'UserId',
        otherKey: 'CourseId'
      });
    }

    verifyPassword(plainPassword) {
      return bcrypt.compareSync(plainPassword, this.password);
    }
  }

  User.init(
    {
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
          msg: 'Email sudah terdaftar'
        },
        validate: {
          notEmpty: { msg: 'Email wajib diisi' },
          isEmail: { msg: 'Format email tidak valid' }
        }
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: 'Password wajib diisi' },
          len: {
            args: [6, 100],
            msg: 'Password minimal 6 karakter'
          }
        }
      },
      role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'Student',
        validate: {
          isIn: {
            args: [['Admin', 'Partner', 'Student']],
            msg: 'Role harus Admin, Partner, atau Student'
          }
        }
      }
    },
    {
      sequelize,
      modelName: 'User',
      hooks: {
        beforeCreate(user) {
          const salt = bcrypt.genSaltSync(10);
          user.password = bcrypt.hashSync(user.password, salt);
        }
      }
    }
  );

  return User;
};
