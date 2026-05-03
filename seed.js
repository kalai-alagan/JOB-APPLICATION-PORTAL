const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.resolve(__dirname, 'linkedin.db');
const db = new Database(dbPath);

async function seed() {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash('password123', salt);

  try {
    // Insert User
    const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get('alex@candidate.com');
    if (!existingUser) {
      db.prepare('INSERT INTO users (email, password_hash, name, role, headline) VALUES (?, ?, ?, ?, ?)')
        .run('alex@candidate.com', hash, 'Alex Rivera', 'user', 'Software Engineer');
      console.log('Created user: alex@candidate.com');
    }

    // Insert Admin
    const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@workforce.com');
    if (!existingAdmin) {
      db.prepare('INSERT INTO users (email, password_hash, name, role, headline) VALUES (?, ?, ?, ?, ?)')
        .run('admin@workforce.com', hash, 'Sarah Jenkins', 'admin', 'HR Manager');
      console.log('Created admin: admin@workforce.com');
    }
    
    console.log('Seed complete.');
  } catch (error) {
    console.error('Error seeding DB:', error);
  }
}

seed();
