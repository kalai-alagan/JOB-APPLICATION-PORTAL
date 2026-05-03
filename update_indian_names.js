const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(__dirname, 'linkedin.db');
const db = new Database(dbPath);

try {
  db.prepare('UPDATE users SET email = ?, name = ? WHERE email = ?').run('rahul@student.com', 'Rahul Sharma', 'kalai@student.com');
  db.prepare('UPDATE users SET email = ?, name = ? WHERE email = ?').run('priya@admin.com', 'Priya Patel', 'joshua@admin.com');
  console.log('Names and emails updated to Indian names successfully.');
} catch (error) {
  console.error(error);
}
