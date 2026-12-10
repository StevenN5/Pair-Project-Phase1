'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Partners', 'location', {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: 'Indonesia'
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('Partners', 'location');
  }
};
