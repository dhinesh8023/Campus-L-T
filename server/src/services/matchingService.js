const db = require('../config/db');
const { emitToUser } = require('../config/socket');

const extractKeywords = (text = '') =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 2);

/**
 * Transparent rule-based matching between lost and found items.
 * Scores opposite-type open items by category, location, keyword overlap, and date proximity.
 */
exports.findMatchesForItem = async (item) => {
  const targetType = item.type === 'lost' ? 'found' : 'lost';
  const { rows: candidates } = await db.query(
    `SELECT * FROM items WHERE type = $1 AND status = 'open' AND user_id != $2`,
    [targetType, item.user_id]
  );

  const sourceWords = new Set([
    ...extractKeywords(item.title),
    ...extractKeywords(item.description),
  ]);

  const scored = candidates
    .map((c) => {
      let score = 0;
      if (item.category_id && c.category_id === item.category_id) score += 30;
      if (item.location_id && c.location_id === item.location_id) score += 25;

      const candWords = extractKeywords(`${c.title} ${c.description}`);
      const overlap = candWords.filter((w) => sourceWords.has(w)).length;
      score += Math.min(35, overlap * 10);

      const daysDiff = Math.abs(new Date(item.reported_at) - new Date(c.reported_at)) / 86400000;
      if (daysDiff <= 7) score += 10;

      return { item: c, score };
    })
    .filter((m) => m.score >= 30)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  // Notify candidate owners in real time
  for (const match of scored) {
    const title = 'Possible Item Match Found';
    const message = `A newly reported ${item.type} item ("${item.title}") matches your ${match.item.type} report ("${match.item.title}") with ${match.score}% confidence.`;
    await db.query(
      `INSERT INTO notifications (user_id, title, message, type) VALUES ($1, $2, $3, 'match')`,
      [match.item.user_id, title, message]
    );
    emitToUser(match.item.user_id, 'notification:new', { title, message, type: 'match' });
  }

  return scored;
};
