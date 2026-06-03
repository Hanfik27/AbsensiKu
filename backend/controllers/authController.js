const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// POST /api/auth/register
exports.register = async (req, res) => {
    const { username, password, nama, alamat, jenis_kelamin } = req.body;

    if (!username || !password || !nama) {
        return res.status(400).json({ message: 'Username, password, dan nama wajib diisi' });
    }

    try {
        const hash = await bcrypt.hash(password, 10);
        db.query(
            'INSERT INTO users (username, password, role, nama, alamat, jenis_kelamin) VALUES (?,?,?,?,?,?)',
            [username, hash, 'employee', nama, alamat || '', jenis_kelamin || 'Laki-laki'],
            (err, result) => {
                if (err) {
                    if (err.code === 'ER_DUP_ENTRY') {
                        return res.status(409).json({ message: 'Username sudah digunakan' });
                    }
                    return res.status(500).json({ message: 'Registrasi gagal', error: err.message });
                }
                res.status(201).json({ message: 'Registrasi berhasil', userId: result.insertId });
            }
        );
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// POST /api/auth/login
exports.login = (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username dan password wajib diisi' });
    }

    db.query(
        'SELECT id, username, password, role, nama, alamat, jenis_kelamin FROM users WHERE username = ?',
        [username],
        async (err, rows) => {
            if (err) return res.status(500).json({ message: 'Server error', error: err.message });
            if (rows.length === 0) return res.status(404).json({ message: 'User tidak ditemukan' });

            const user = rows[0];
            const match = await bcrypt.compare(password, user.password);
            if (!match) return res.status(401).json({ message: 'Password salah' });

            const token = jwt.sign(
                { id: user.id, username: user.username, role: user.role, nama: user.nama },
                process.env.JWT_SECRET,
                { expiresIn: '1d' }
            );

            res.json({
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    role: user.role,
                    nama: user.nama,
                    alamat: user.alamat,
                    jenis_kelamin: user.jenis_kelamin,
                },
            });
        }
    );
};
