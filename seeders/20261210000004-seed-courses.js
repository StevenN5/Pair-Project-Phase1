'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    await queryInterface.bulkInsert('Courses', [
      {
        name: 'Full Stack JavaScript Immersive',
        description: 'Bootcamp intensif tatap muka untuk menguasai JavaScript, Node.js, Express, PostgreSQL, Sequelize, dan React dari dasar hingga siap kerja (Beginner to Intermediate).',
        PartnerId: 1,
        CategoryId: 2, // Offline
        createdAt: now,
        updatedAt: now
      },
      {
        name: 'Data Science & Machine Learning Bootcamp',
        description: 'Program intensif Python, SQL, analisis data, dan Machine Learning untuk pemula hingga menengah secara tatap muka di kampus (Beginner - Intermediate).',
        PartnerId: 1,
        CategoryId: 2, // Offline
        createdAt: now,
        updatedAt: now
      },
      {
        name: 'Frontend Web Developer Expert',
        description: 'Kelas online terstruktur mempelajari HTML, CSS, JavaScript modern, aksesibilitas web, dan PWA untuk level menengah hingga lanjutan (Intermediate - Advanced).',
        PartnerId: 2,
        CategoryId: 1, // Online
        createdAt: now,
        updatedAt: now
      },
      {
        name: 'Belajar Dasar Pemrograman Web',
        description: 'Kursus online ramah pemula untuk memahami dasar HTML5, CSS3, dan layout responsif menggunakan Flexbox (Beginner).',
        PartnerId: 2,
        CategoryId: 1, // Online
        createdAt: now,
        updatedAt: now
      },
      {
        name: 'UI/UX Design Bootcamp & Figma Mastery',
        description: 'Pelajari riset pengguna, wireframing, prototyping di Figma, dan design system secara online untuk pemula dan menengah (Beginner - Intermediate).',
        PartnerId: 3,
        CategoryId: 1, // Online
        createdAt: now,
        updatedAt: now
      },
      {
        name: 'Backend Microservices Architecture with Node.js',
        description: 'Kursus online tingkat lanjutan membahas arsitektur microservices, Docker, caching Redis, dan scaling Express.js (Advanced).',
        PartnerId: 3,
        CategoryId: 1, // Online
        createdAt: now,
        updatedAt: now
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Courses', null, {
      truncate: true,
      cascade: true,
      restartIdentity: true
    });
  }
};
