# EduCoding — Pair Project Hacktiv8 Phase 1

Platform penghubung pengguna yang ingin belajar dengan penyedia program pendidikan (Hacktiv8, Dicoding, Udemy, dll.) menggunakan **Express.js, Sequelize, PostgreSQL, dan EJS**.

## Cara Menjalankan di Lokal

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Konfigurasi Environment**
   Sesuaikan username/password PostgreSQL di file `.env` (sudah tersedia template `.env.example`).

3. **Buat Database, Jalankan Migration & Seeder**
   ```bash
   npx sequelize-cli db:create
   npx sequelize-cli db:migrate
   npx sequelize-cli db:seed:all
   ```

4. **Jalankan Server**
   ```bash
   npm run dev
   ```
   Buka browser ke `http://localhost:3000`.

## Akun Demo (Hasil Seeder)

| Role | Email | Password |
| :--- | :--- | :--- |
| Admin | `admin@educoding.com` | `admin123` |
| Partner (Hacktiv8) | `hacktiv8@educoding.com` | `partner123` |
| Partner (Dicoding) | `dicoding@educoding.com` | `partner123` |
| Partner (Udemy) | `udemy@educoding.com` | `partner123` |
| Student | `student@educoding.com` | `student123` |
