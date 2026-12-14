const db = require('../config/db');
const AppError = require('../utils/AppError');

exports.createClaim = async (claimantId, { itemId, proofDescription }) => {
  const itemRes = await db.query('SELECT id, status FROM items WHERE id = $1', [itemId]);
  if (itemRes.rows.length === 0) throw new AppError('Item not found.', 404);
  if (itemRes.rows[0].status !== 'open') {
    throw new AppError('This item is no longer open for claims.', 400);
  }

  const { rows } = await db.query(
    `INSERT INTO claims (item_id, claimant_id, proof_description)
     VALUES ($1, $2, $3) RETURNING *`,
    [itemId, claimantId, proofDescription]
  );
  return rows[0];
};

exports.listClaims = async (user) => {
  const base = `
    SELECT c.*, i.title AS item_title, u.name AS claimant_name, u.reg_no AS claimant_reg, u.department
    FROM claims c
    JOIN items i ON c.item_id = i.id
    JOIN users u ON c.claimant_id = u.id
  `;
  if (user.role === 'admin') {
    const { rows } = await db.query(`${base} ORDER BY c.created_at DESC`);
    return rows;
  }
  const { rows } = await db.query(`${base} WHERE c.claimant_id = $1 ORDER BY c.created_at DESC`, [user.id]);
  return rows;
};

exports.reviewClaim = async (claimId, adminId, status) => {
  const client = await db.getClient();
  try {
    await client.query('BEGIN');
    const claimRes = await client.query(
      `UPDATE claims SET status = $1, reviewed_by = $2, reviewed_at = NOW()
       WHERE id = $3 AND status = 'pending' RETURNING *`,
      [status, adminId, claimId]
    );
    if (claimRes.rows.length === 0) {
      throw new AppError('Pending claim not found.', 404);
    }

    const claim = claimRes.rows[0];
    if (status === 'approved') {
      await client.query(`UPDATE items SET status = 'claimed', updated_at = NOW() WHERE id = $1`, [claim.item_id]);
    }

    await client.query(
      `INSERT INTO notifications (user_id, title, message, type)
       VALUES ($1, $2, $3, $4)`,
      [
        claim.claimant_id,
        `Claim ${status}`,
        `Your claim for item #${claim.item_id} has been ${status}.`,
        status === 'approved' ? 'success' : 'info',
      ]
    );

    await client.query('COMMIT');
    return claim;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};
