const db = require('../config/db');
const AppError = require('../utils/AppError');

exports.listItems = async ({ type, categoryId, status, q, page = 1, limit = 12 }) => {
  const conditions = ['i.type = $1'];
  const params = [type];

  if (categoryId) {
    params.push(categoryId);
    conditions.push(`i.category_id = $${params.length}`);
  }
  if (status) {
    params.push(status);
    conditions.push(`i.status = $${params.length}`);
  }
  if (q) {
    params.push(`%${q}%`);
    conditions.push(`(i.title ILIKE $${params.length} OR i.description ILIKE $${params.length})`);
  }

  const offset = (Math.max(1, Number(page)) - 1) * Number(limit);
  params.push(Number(limit), offset);

  const sql = `
    SELECT i.*, c.name AS category_name, l.name AS location_name, u.name AS posted_by, u.reg_no AS posted_by_reg,
      (SELECT image_url FROM item_images WHERE item_id = i.id AND is_primary = TRUE LIMIT 1) AS primary_image
    FROM items i
    LEFT JOIN categories c ON i.category_id = c.id
    LEFT JOIN locations l ON i.location_id = l.id
    JOIN users u ON i.user_id = u.id
    WHERE ${conditions.join(' AND ')}
    ORDER BY i.created_at DESC
    LIMIT $${params.length - 1} OFFSET $${params.length}
  `;
  const { rows } = await db.query(sql, params);
  return rows;
};

exports.getItemById = async (id) => {
  const { rows } = await db.query(
    `SELECT i.*, c.name AS category_name, l.name AS location_name, u.name AS posted_by, u.reg_no AS posted_by_reg
     FROM items i
     LEFT JOIN categories c ON i.category_id = c.id
     LEFT JOIN locations l ON i.location_id = l.id
     JOIN users u ON i.user_id = u.id
     WHERE i.id = $1`,
    [id]
  );
  if (rows.length === 0) throw new AppError('Item not found.', 404);
  return rows[0];
};

exports.createItem = async (type, userId, data) => {
  const { rows } = await db.query(
    `INSERT INTO items (title, description, type, category_id, location_id, user_id, verification_hint, image_url, reported_date)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, COALESCE($9::date, CURRENT_DATE))
     RETURNING *`,
    [
      data.title,
      data.description,
      type,
      data.categoryId || null,
      data.locationId || null,
      userId,
      data.verificationHint || null,
      data.imageUrl || null,
      data.reportedDate || null,
    ]
  );
  return rows[0];
};

exports.deleteItem = async (id, user) => {
  const existing = await exports.getItemById(id);
  if (user.role !== 'admin' && existing.user_id !== user.id) {
    throw new AppError('You can only delete your own reports.', 403);
  }
  await db.query('DELETE FROM items WHERE id = $1', [id]);
  return true;
};
