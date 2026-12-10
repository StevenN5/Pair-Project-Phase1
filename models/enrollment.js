'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Enrollment extends Model {
    static associate(models) {
      Enrollment.belongsTo(models.User, { foreignKey: 'UserId' });
      Enrollment.belongsTo(models.Course, { foreignKey: 'CourseId' });
    }
  }

  Enrollment.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      UserId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      CourseId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'Enrolled',
        validate: {
          isIn: {
            args: [['Enrolled', 'In Progress', 'Completed', 'Cancelled']],
            msg: 'Status pendaftaran tidak valid'
          }
        }
      }
    },
    {
      sequelize,
      modelName: 'Enrollment'
    }
  );

  return Enrollment;
};
