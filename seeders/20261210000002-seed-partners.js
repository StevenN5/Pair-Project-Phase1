'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    await queryInterface.bulkInsert('Partners', [
      {
        name: 'Hacktiv8',
        website: 'https://www.hacktiv8.com',
        description: 'Coding bootcamp intensif untuk mencetak Full Stack Developer, Data Scientist, dan AI Engineer siap kerja.',
        UserId: 2,
        createdAt: now,
        updatedAt: now
      },
      {
        name: 'Dicoding',
        website: 'https://www.dicoding.com',
        description: 'Platform belajar pemrograman terakreditasi global dengan kurikulum standar industri teknologi.',
        UserId: 3,
        createdAt: now,
        updatedAt: now
      },
      {
        name: 'Udemy',
        website: 'https://www.udemy.com',
        description: 'Marketplace kursus online global dengan ribuan materi pemrograman, desain UI/UX, dan teknologi.',
        UserId: 4,
        createdAt: now,
        updatedAt: now
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Partners', null, {
      truncate: true,
      cascade: true,
      restartIdentity: true
    });
  }
};
