const bcrypt = require('bcrypt');
const db = require('../config/db');
const AppError = require('../utils/AppError');
const { signToken } = require('../utils/jwt');

const SALT_ROUNDS = 10;

const sanitizeUser = (u) => ({
  id: u.id,
  name: u.name,
  regNo: u.reg_no,
  email: u.email,
  department: u.department,
  phone: u.phone,
  role: u.role,
  status: u.status,
  createdAt: u.created_at,
});

exports.registerStudent = async ({ name, regNo, email, department, phone, password }) => {
  const existing = await db.query('SELECT id FROM users WHERE reg_no = $1 OR email = $2', [regNo, email]);
  if (existing.rows.length > 0) {
    throw new AppError('A user with this register number or email already exists.', 409);
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const { rows } = await db.query(
    `INSERT INTO users (name, reg_no, email, password_hash, department, phone, role)
     VALUES ($1, $2, $3, $4, $5, $6, 'student')
     RETURNING *`,
    [name, regNo, email, passwordHash, department, phone || null]
  );

  const user = sanitizeUser(rows[0]);
  const token = signToken({ id: user.id, role: user.role, regNo: user.regNo });
  return { user, token };
};

exports.login = async ({ identifier, password, expectedRole }) => {
  const { rows } = await db.query(
    'SELECT * FROM users WHERE (reg_no = $1 OR email = $1) AND role = $2',
    [identifier, expectedRole]
  );

  if (rows.length === 0) {
    throw new AppError('Invalid credentials.', 401);
  }

  const record = rows[0];
  if (record.status === 'suspended') {
    throw new AppError('Your account has been suspended. Contact campus administration.', 403);
  }

  const match = await bcrypt.compare(password, record.password_hash);
  if (!match) {
    throw new AppError('Invalid credentials.', 401);
  }

  const user = sanitizeUser(record);
  const token = signToken({ id: user.id, role: user.role, regNo: user.regNo });
  return { user, token };
};
