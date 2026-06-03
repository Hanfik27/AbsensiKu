const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

const db = mysql.createConnection({
    host:     process.env.DB_HOST     || 'localhost',
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME     || 'db_absensi',
});

db.connect(async (err) => {
    if (err) {
        console.error('❌  Database connection failed:', err.message);
        return;
    }
    console.log('✓  Connected to MySQL');

    // Create tables
    db.query(`
        CREATE TABLE IF NOT EXISTS users (
            id            INT AUTO_INCREMENT PRIMARY KEY,
            username      VARCHAR(50)  UNIQUE NOT NULL,
            password      VARCHAR(255) NOT NULL,
            role          ENUM('admin','employee') DEFAULT 'employee',
            nama          VARCHAR(100) NOT NULL,
            alamat        TEXT,
            jenis_kelamin ENUM('Laki-laki','Perempuan'),
            created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `, (e) => { if (e) console.error('Error creating users table:', e.message); });

    db.query(`
        CREATE TABLE IF NOT EXISTS attendance (
            id            INT AUTO_INCREMENT PRIMARY KEY,
            user_id       INT  NOT NULL,
            tanggal_absen DATE NOT NULL,
            jam_masuk     TIME,
            jam_keluar    TIME,
            created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
    `, (e) => { if (e) console.error('Error creating attendance table:', e.message); });

    // Seed default admin if not exists
    db.query('SELECT id FROM users WHERE username = ?', ['admin'], async (e, rows) => {
        if (e) return console.error('Error checking admin:', e.message);
        if (rows.length > 0) {
            console.log('✓  Admin user already exists');
            return;
        }
        const hash = await bcrypt.hash('admin123', 10);
        db.query(
            'INSERT INTO users (username, password, role, nama, alamat, jenis_kelamin) VALUES (?,?,?,?,?,?)',
            ['admin', hash, 'admin', 'Administrator', 'Kantor Pusat', 'Laki-laki'],
            (e2) => {
                if (e2) console.error('Error seeding admin:', e2.message);
                else console.log('✓  Admin seeded  →  username: admin / password: admin123');
            }
        );
    });
});

module.exports = db;
