# AbsensiKu — Sistem Manajemen Absensi Karyawan

Aplikasi web full-stack untuk pengelolaan absensi karyawan dengan panel admin berbasis template **BackStrap** (CoreUI + Bootstrap 4). Dibangun menggunakan **Vue 3** (frontend), **Node.js + Express** (backend), dan **MySQL** (database via Laragon).

---

## 📋 Fitur

### 👤 Karyawan
- Registrasi akun mandiri (nama, alamat, jenis kelamin, username, password)
- Login ke halaman absensi pribadi
- Input absensi harian (tanggal, jam masuk, jam keluar)
- Data profil ditampilkan otomatis dari akun (read-only)

### 🛡️ Admin
- Login menggunakan akun admin
- Melihat seluruh data absensi karyawan
- Pencarian berdasarkan nama atau username
- Sorting kolom (nama, tanggal, jam masuk)
- Pagination data
- Edit semua data: nama, alamat, jenis kelamin, password, tanggal & jam absen
- Hapus data absensi

---

## 🛠️ Tech Stack

| Layer      | Teknologi                          |
|------------|------------------------------------|
| Frontend   | Vue 3, Vite, Vue Router, Pinia, Axios |
| Styling    | Bootstrap 5, Bootstrap Icons, Custom CSS (BackStrap theme) |
| Backend    | Node.js, Express.js                |
| Database   | MySQL (via Laragon)                |
| Auth       | JWT (jsonwebtoken), bcryptjs       |

---

## 📁 Struktur Proyek

```
Absensi/
├── backend/
│   ├── config/
│   │   └── db.js               # Koneksi MySQL + auto-create tabel + seed admin
│   ├── controllers/
│   │   ├── authController.js   # Register & Login logic
│   │   └── attendanceController.js  # CRUD absensi
│   ├── middleware/
│   │   ├── auth.js             # JWT verification middleware
│   │   └── adminOnly.js        # Admin role guard
│   ├── routes/
│   │   ├── authRoutes.js       # POST /api/auth/register, /login
│   │   └── attendanceRoutes.js # GET/POST/PUT/DELETE /api/attendance
│   ├── .env                    # Konfigurasi environment
│   ├── package.json
│   └── server.js               # Entry point Express
│
├── frontend/
│   ├── src/
│   │   ├── router/
│   │   │   └── index.js        # Route definitions + navigation guards
│   │   ├── services/
│   │   │   └── api.js          # Axios instance + auth interceptor
│   │   ├── stores/
│   │   │   └── auth.js         # Pinia store (token, user, login/logout)
│   │   ├── views/
│   │   │   ├── Login.vue       # Halaman login (admin & karyawan)
│   │   │   ├── Register.vue    # Halaman registrasi karyawan
│   │   │   ├── AttendanceList.vue   # Dashboard admin (CRUD)
│   │   │   └── AttendanceForm.vue   # Form absensi karyawan
│   │   ├── App.vue             # Layout utama (header + sidebar + router-view)
│   │   ├── main.js             # Entry point Vue
│   │   └── style.css           # BackStrap-inspired global styles
│   ├── index.html
│   ├── vite.config.js          # Vite config + proxy /api → backend
│   └── package.json
│
└── db_absensi.sql        # SQL untuk setup database (tanpa sample data)
```

---

## ⚙️ Prasyarat

Pastikan sudah terinstal:
- [Node.js](https://nodejs.org/) (v18 atau lebih baru)
- [Laragon](https://laragon.org/) (versi Full, dengan MySQL)
- npm (sudah include bersama Node.js)

---

## 🚀 Cara Menjalankan Proyek

### Langkah 1 — Clone / Buka Proyek

Buka folder proyek di terminal:
```bash
cd d:\Assignment\Code\Project\Absensi
```

---

### Langkah 2 — Setup Database MySQL

1. **Jalankan Laragon** dan pastikan service **MySQL** sudah aktif (tombol hijau).
2. Buka **HeidiSQL** atau **phpMyAdmin** dari Laragon.
3. Jalankan file SQL berikut untuk membuat database dan tabel:
   ```
   File: db_absensi_clean.sql
   ```
   > Cara import di HeidiSQL: `File → Load SQL file → pilih db_absensi_clean.sql → Execute`

   > Cara import via phpMyAdmin: Klik tab **Import** → pilih file → klik **Go**

4. Database `db_absensi` akan terbuat otomatis dengan 2 tabel: `users` dan `attendance`.

> **Catatan:** Akun admin default akan dibuat **otomatis oleh backend** saat pertama kali server dijalankan. Jika sudah mengimpor SQL dan admin tidak bisa login, hapus baris admin di database lalu restart backend.

---

### Langkah 3 — Konfigurasi Backend

1. Buka file `backend/.env`:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=         ← kosongkan jika Laragon default (tanpa password)
   DB_NAME=db_absensi
   JWT_SECRET=absensi_rahasia_123
   ```
2. Ubah `DB_PASSWORD` jika MySQL Laragon Anda memiliki password root.

---

### Langkah 4 — Install & Jalankan Backend

```bash
cd backend
npm install
npm run dev
```

Output sukses akan terlihat seperti:
```
==================================================
🚀  Server running on port 3000
==================================================

✓  Connected to MySQL
✓  Admin seeded  →  username: admin / password: admin123
```

---

### Langkah 5 — Install & Jalankan Frontend

Buka terminal baru (jangan tutup terminal backend):

```bash
cd frontend
npm install
npm run dev
```

Output sukses:
```
  VITE v8.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/   ← akses dari HP pakai IP ini
```

---

### Langkah 6 — Buka di Browser

Buka browser dan akses: **http://localhost:5173**

---

## 🔐 Akun Default

| Role     | Username | Password  |
|----------|----------|-----------|
| Admin    | `admin`  | `admin123`|
| Karyawan | Daftar sendiri via halaman Register | — |

---

## 📱 Akses dari HP / Perangkat Lain

1. Pastikan HP dan komputer terhubung ke **Wi-Fi yang sama**.
2. Cari IP komputer Anda di PowerShell/CMD:
   ```cmd
   ipconfig
   ```
   Cari **IPv4 Address** di bagian Wi-Fi, contoh: `192.168.1.15`
3. Akses dari browser HP:
   ```
   http://192.168.1.15:5173
   ```

> Jika tidak bisa diakses, izinkan Node.js melewati Windows Firewall:
> **Windows Defender Firewall → Allow an app → Node.js → centang Private & Public**

---

## 🔗 API Endpoints

### Auth
| Method | Endpoint              | Akses  | Keterangan             |
|--------|-----------------------|--------|------------------------|
| POST   | `/api/auth/register`  | Public | Registrasi karyawan    |
| POST   | `/api/auth/login`     | Public | Login (semua role)     |

### Absensi
| Method | Endpoint              | Akses    | Keterangan                          |
|--------|-----------------------|----------|-------------------------------------|
| GET    | `/api/attendance`     | Auth     | List semua absensi (dengan search/sort/pagination) |
| POST   | `/api/attendance`     | Auth     | Tambah absensi (karyawan sendiri)   |
| PUT    | `/api/attendance/:id` | Admin    | Edit absensi + data karyawan        |
| DELETE | `/api/attendance/:id` | Admin    | Hapus data absensi                  |

---

## 🗄️ Skema Database

### Tabel `users`
| Kolom          | Tipe                        | Keterangan             |
|----------------|-----------------------------|------------------------|
| id             | INT AUTO_INCREMENT PK       |                        |
| username       | VARCHAR(50) UNIQUE          |                        |
| password       | VARCHAR(255)                | bcrypt hash            |
| role           | ENUM('admin','employee')    |                        |
| nama           | VARCHAR(100)                |                        |
| alamat         | TEXT                        |                        |
| jenis_kelamin  | ENUM('Laki-laki','Perempuan') |                      |
| created_at     | TIMESTAMP                   |                        |

### Tabel `attendance`
| Kolom          | Tipe              | Keterangan                          |
|----------------|-------------------|-------------------------------------|
| id             | INT AUTO_INCREMENT PK |                                 |
| user_id        | INT (FK → users)  | ON DELETE CASCADE                   |
| tanggal_absen  | DATE              |                                     |
| jam_masuk      | TIME              |                                     |
| jam_keluar     | TIME              |                                     |
| created_at     | TIMESTAMP         |                                     |

---

## 🐛 Troubleshooting

### ❌ Status 400 saat Login
Password di database menggunakan hash dummy. Solusi:
```sql
-- Jalankan di HeidiSQL / phpMyAdmin
DELETE FROM users WHERE username = 'admin';
```
Lalu restart backend — admin akan di-seed ulang dengan hash yang benar.

### ❌ Tidak bisa konek ke database
- Pastikan MySQL di Laragon sudah **Running** (indikator hijau)
- Periksa `DB_PASSWORD` di `backend/.env`
- Pastikan nama database `db_absensi` sudah dibuat

### ❌ Frontend tidak bisa akses API
- Pastikan backend berjalan di port 3000
- Periksa Vite proxy di `vite.config.js` sudah mengarah ke `http://localhost:3000`

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan tugas/assignment. Bebas digunakan dan dimodifikasi.
