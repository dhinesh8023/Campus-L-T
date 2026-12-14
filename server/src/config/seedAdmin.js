const bcrypt = require('bcrypt');
const db = require('./db');
require('dotenv').config();

const SALT_ROUNDS = 10;

async function seedAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@campuslf.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin1234';

  if (process.env.NODE_ENV === 'production' && adminPassword === 'admin1234') {
    console.error('SECURITY ERROR: Default ADMIN_PASSWORD must be changed before production deployment.');
    process.exit(1);
  }

  try {
    const existing = await db.query(
      'SELECT id, email FROM users WHERE email = $1 OR role = $2 LIMIT 1',
      [adminEmail, 'admin']
    );

    if (existing.rows.length > 0) {
      console.log(`Admin account already exists (${existing.rows[0].email}). Skipping creation.`);
      process.exit(0);
    }

    const passwordHash = await bcrypt.hash(adminPassword, SALT_ROUNDS);
    const { rows } = await db.query(
      `INSERT INTO users (name, reg_no, email, password_hash, department, role, status)
       VALUES ($1, $2, $3, $4, $5, 'admin', 'active')
       RETURNING id, email, role`,
      ['Campus Administrator', 'ADMIN-01', adminEmail, passwordHash, 'Administration']
    );

    console.log(`Default admin created: ${rows[0].email} (role: ${rows[0].role})`);
    process.exit(0);
  } catch (err) {
    console.error('Failed to seed admin:', err.message);
    process.exit(1);
  }
}

seedAdmin();
