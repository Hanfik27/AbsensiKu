-- =====================================================
-- DATABASE: db_absensi
-- EMPLOYEE ATTENDANCE MANAGEMENT SYSTEM
-- SETUP ONLY (No sample data - clean install)
-- =====================================================

-- Drop database if exists
DROP DATABASE IF EXISTS `db_absensi`;

-- Create database
CREATE DATABASE `db_absensi` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE `db_absensi`;

-- =====================================================
-- TABLE: users
-- Contains user credentials and profile information
-- =====================================================
CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) UNIQUE NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'employee') DEFAULT 'employee',
  `nama` VARCHAR(100) NOT NULL,
  `alamat` TEXT,
  `jenis_kelamin` ENUM('Laki-laki', 'Perempuan'),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY `idx_username` (`username`),
  KEY `idx_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLE: attendance
-- Contains attendance records for each user
-- =====================================================
CREATE TABLE `attendance` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `tanggal_absen` DATE NOT NULL,
  `jam_masuk` TIME,
  `jam_keluar` TIME,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY `idx_user_id` (`user_id`),
  KEY `idx_tanggal_absen` (`tanggal_absen`),
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- INSERT: Default Admin User
-- Username: admin
-- Password: admin123
-- 
-- NOTE: The password will be set automatically by the backend
-- on first run. This hash is just a placeholder.
-- =====================================================
INSERT INTO `users` (
  `username`, 
  `password`, 
  `role`, 
  `nama`, 
  `alamat`, 
  `jenis_kelamin`
) VALUES (
  'admin',
  '$2a$10$dummyhashadmin123dummyhashadmin123',
  'admin',
  'Administrator',
  'Kantor Pusat',
  'Laki-laki'
);

-- =====================================================
-- VERIFY INSTALLATION
-- =====================================================

SELECT '✓ Database setup complete!' as 'STATUS';
SELECT COUNT(*) as 'Total Users' FROM `users`;
SELECT COUNT(*) as 'Total Attendance Records' FROM `attendance`;

-- =====================================================
-- END OF DATABASE SETUP
-- =====================================================
-- 
-- CREDENTIALS:
-- Admin:
--   Username: admin
--   Password: admin123
-- 
-- Backend akan automatically create password hash saat startup
-- 
-- =====================================================
