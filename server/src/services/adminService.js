const db = require('../config/db');
const AppError = require('../utils/AppError');

exports.listStudents = async () => {
  const { rows } = await db.query(
    `SELECT id, name, reg_no, email, department, phone, status, created_at
     FROM users WHERE role = 'student' ORDER BY created_at DESC`
  );
  return rows;
};

exports.toggleStudentStatus = async (id) => {
  const { rows } = await db.query(
    `UPDATE users
     SET status = CASE WHEN status = 'active' THEN 'suspended' ELSE 'active' END, updated_at = NOW()
     WHERE id = $1 AND role = 'student'
     RETURNING id, name, reg_no, status`,
    [id]
  );
  if (rows.length === 0) throw new AppError('Student not found.', 404);
  return rows[0];
};

exports.getAnalytics = async () => {
  const [items, users, claims] = await Promise.all([
    db.query(`SELECT type, status, COUNT(*)::int AS count FROM items GROUP BY type, status`),
    db.query(`SELECT COUNT(*)::int AS total FROM users WHERE role = 'student'`),
    db.query(`SELECT status, COUNT(*)::int AS count FROM claims GROUP BY status`),
  ]);

  return {
    itemsBreakdown: items.rows,
    totalStudents: users.rows[0]?.total || 0,
    claimsBreakdown: claims.rows,
  };
};
