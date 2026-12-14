const fs = require('fs');
const path = require('path');
const db = require('../config/db');

async function runSqlFile(filename) {
  const filePath = path.join(__dirname, '../../migrations', filename);
  const sql = fs.readFileSync(filePath, 'utf8');
  await db.query(sql);
  console.log(`Executed ${filename}`);
}

async function main() {
  const mode = process.argv[2] || 'migrate';
  try {
    if (mode === 'migrate') {
      await runSqlFile('001_initial_schema.sql');
    } else if (mode === 'seed') {
      await runSqlFile('002_seed_data.sql');
    }
    console.log('Database operation completed.');
    process.exit(0);
  } catch (err) {
    console.error('Database operation failed:', err.message);
    process.exit(1);
  }
}

main();
