const db = require('../config/db');
const bcrypt = require('bcryptjs');

// Allowed sort columns (whitelist to prevent SQL injection)
const SORT_WHITELIST = ['a.id', 'a.tanggal_absen', 'a.jam_masuk', 'a.jam_keluar', 'u.nama'];

// GET /api/attendance  — admin: all records | employee: their own records
exports.getAll = (req, res) => {
    const page   = Math.max(1, parseInt(req.query.page)  || 1);
    const limit  = Math.max(1, parseInt(req.query.limit) || 10);
    const offset = (page - 1) * limit;
    const sort   = SORT_WHITELIST.includes(req.query.sort) ? req.query.sort : 'a.tanggal_absen';
    const search = req.query.search || '';

    const where        = search ? 'WHERE u.nama LIKE ? OR u.username LIKE ?' : '';
    const searchParams = search ? [`%${search}%`, `%${search}%`] : [];

    const countSql = `SELECT COUNT(*) AS total FROM attendance a JOIN users u ON a.user_id = u.id ${where}`;
    const dataSql  = `
        SELECT a.id, a.user_id, a.tanggal_absen, a.jam_masuk, a.jam_keluar,
               u.username, u.nama, u.alamat, u.jenis_kelamin
        FROM   attendance a
        JOIN   users u ON a.user_id = u.id
        ${where}
        ORDER  BY ${sort} DESC
        LIMIT  ? OFFSET ?
    `;

    db.query(countSql, searchParams, (err, countRows) => {
        if (err) return res.status(500).json({ message: 'Gagal menghitung data', error: err.message });

        const total = countRows[0].total;
        db.query(dataSql, [...searchParams, limit, offset], (err2, rows) => {
            if (err2) return res.status(500).json({ message: 'Gagal mengambil data', error: err2.message });

            res.json({
                data:       rows,
                pagination: { total, page, limit, pages: Math.ceil(total / limit) },
            });
        });
    });
};

// POST /api/attendance  — employee submits own attendance
exports.create = (req, res) => {
    const { tanggal_absen, jam_masuk, jam_keluar } = req.body;

    if (!tanggal_absen || !jam_masuk || !jam_keluar) {
        return res.status(400).json({ message: 'Tanggal, jam masuk, dan jam keluar wajib diisi' });
    }

    db.query(
        'INSERT INTO attendance (user_id, tanggal_absen, jam_masuk, jam_keluar) VALUES (?,?,?,?)',
        [req.user.id, tanggal_absen, jam_masuk, jam_keluar],
        (err, result) => {
            if (err) return res.status(500).json({ message: 'Gagal menyimpan absensi', error: err.message });
            res.status(201).json({ message: 'Absensi berhasil disimpan', id: result.insertId });
        }
    );
};

// PUT /api/attendance/:id  — admin updates attendance + user data
exports.update = async (req, res) => {
    const { id } = req.params;
    const { tanggal_absen, jam_masuk, jam_keluar, nama, alamat, jenis_kelamin, password } = req.body;

    // Lookup user_id from attendance record
    db.query('SELECT user_id FROM attendance WHERE id = ?', [id], async (err, rows) => {
        if (err)            return res.status(500).json({ message: 'DB error', error: err.message });
        if (!rows.length)   return res.status(404).json({ message: 'Data absensi tidak ditemukan' });

        const userId = rows[0].user_id;

        // Update attendance
        db.query(
            'UPDATE attendance SET tanggal_absen=?, jam_masuk=?, jam_keluar=? WHERE id=?',
            [tanggal_absen, jam_masuk, jam_keluar, id],
            async (err2) => {
                if (err2) return res.status(500).json({ message: 'Gagal update absensi', error: err2.message });

                // Build dynamic user update
                const fields = [];
                const vals   = [];
                if (nama          != null) { fields.push('nama=?');          vals.push(nama); }
                if (alamat        != null) { fields.push('alamat=?');        vals.push(alamat); }
                if (jenis_kelamin != null) { fields.push('jenis_kelamin=?'); vals.push(jenis_kelamin); }
                if (password?.trim()) {
                    fields.push('password=?');
                    vals.push(await bcrypt.hash(password.trim(), 10));
                }

                if (!fields.length) return res.json({ message: 'Absensi berhasil diperbarui' });

                vals.push(userId);
                db.query(`UPDATE users SET ${fields.join(', ')} WHERE id=?`, vals, (err3) => {
                    if (err3) return res.status(500).json({ message: 'Gagal update data karyawan', error: err3.message });
                    res.json({ message: 'Data berhasil diperbarui' });
                });
            }
        );
    });
};

// DELETE /api/attendance/:id  — admin deletes a record
exports.delete = (req, res) => {
    db.query('DELETE FROM attendance WHERE id=?', [req.params.id], (err, result) => {
        if (err)                    return res.status(500).json({ message: 'Gagal menghapus data', error: err.message });
        if (!result.affectedRows)   return res.status(404).json({ message: 'Data tidak ditemukan' });
        res.json({ message: 'Data berhasil dihapus' });
    });
};
