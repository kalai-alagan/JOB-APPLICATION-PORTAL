const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(__dirname, 'linkedin.db');
const db = new Database(dbPath);

try {
  db.prepare('UPDATE users SET email = ?, name = ? WHERE email = ?').run('kalai@student.com', 'Kalai Alagan', 'alex@candidate.com');
  db.prepare('UPDATE users SET email = ?, name = ? WHERE email = ?').run('joshua@admin.com', 'Joshua Admin', 'admin@workforce.com');
  console.log('Names and emails updated successfully.');
} catch (error) {
  console.error(error);
}
