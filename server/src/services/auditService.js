const db = require('../config/db');

exports.logAction = async ({ actorId, action, entityType, entityId = null, metadata = {} }) => {
  try {
    await db.query(
      `INSERT INTO activity_logs (actor_id, action, entity_type, entity_id, metadata)
       VALUES ($1, $2, $3, $4, $5::jsonb)`,
      [actorId || null, action, entityType, entityId, JSON.stringify(metadata)]
    );
  } catch (err) {
    console.error('Audit log error:', err.message);
  }
};

exports.getLogs = async (limit = 50) => {
  const { rows } = await db.query(
    `SELECT a.*, u.name AS actor_name, u.reg_no AS actor_reg, u.role AS actor_role
     FROM activity_logs a
     LEFT JOIN users u ON a.actor_id = u.id
     ORDER BY a.created_at DESC
     LIMIT $1`,
    [limit]
  );
  return rows;
};
