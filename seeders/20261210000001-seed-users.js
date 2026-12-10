'use strict';

const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface) {
    const salt = bcrypt.genSaltSync(10);
    const now = new Date();

    await queryInterface.bulkInsert('Users', [
      {
        email: 'admin@educoding.com',
        password: bcrypt.hashSync('admin123', salt),
        role: 'Admin',
        createdAt: now,
        updatedAt: now
      },
      {
        email: 'hacktiv8@educoding.com',
        password: bcrypt.hashSync('partner123', salt),
        role: 'Partner',
        createdAt: now,
        updatedAt: now
      },
      {
        email: 'dicoding@educoding.com',
        password: bcrypt.hashSync('partner123', salt),
        role: 'Partner',
        createdAt: now,
        updatedAt: now
      },
      {
        email: 'udemy@educoding.com',
        password: bcrypt.hashSync('partner123', salt),
        role: 'Partner',
        createdAt: now,
        updatedAt: now
      },
      {
        email: 'student@educoding.com',
        password: bcrypt.hashSync('student123', salt),
        role: 'Student',
        createdAt: now,
        updatedAt: now
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Users', null, {
      truncate: true,
      cascade: true,
      restartIdentity: true
    });
  }
};
