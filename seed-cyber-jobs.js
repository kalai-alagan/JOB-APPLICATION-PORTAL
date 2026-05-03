const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(__dirname, 'linkedin.db');
const db = new Database(dbPath);

async function seed() {
  try {
    const admin = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@workforce.com');
    const user = db.prepare('SELECT id FROM users WHERE email = ?').get('alex@candidate.com');

    if (!admin || !user) {
      console.log('Users not found. Please run seed.js first.');
      return;
    }

    // Drop tables to recreate with new schema
    db.prepare('DROP TABLE IF EXISTS applications').run();
    db.prepare('DROP TABLE IF EXISTS jobs').run();

    // Recreate tables with new schema
    db.exec(`
      CREATE TABLE IF NOT EXISTS jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        company TEXT NOT NULL,
        location TEXT NOT NULL,
        type TEXT NOT NULL,
        salary TEXT NOT NULL DEFAULT '₹8,00,000 - ₹12,00,000',
        experience TEXT NOT NULL DEFAULT '2-4 Years',
        description TEXT NOT NULL,
        posted_by INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (posted_by) REFERENCES users (id)
      );

      CREATE TABLE IF NOT EXISTS applications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        job_id INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (job_id) REFERENCES jobs (id),
        FOREIGN KEY (user_id) REFERENCES users (id),
        UNIQUE(job_id, user_id)
      );
    `);

    // Insert Cybersecurity Jobs with INR and distinct experience
    const insertJob = db.prepare('INSERT INTO jobs (title, company, location, type, salary, experience, description, posted_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    const jobs = [
      ['Senior SOC Analyst (L3)', 'CyberShield Intelligence', 'New Delhi', 'Full-time', '₹20,00,000 - ₹30,00,000', '5-8 Years', 'Lead incident response and threat hunting operations.', admin.id],
      ['Penetration Tester', 'RedTeam Security', 'Remote', 'Contract', '₹15,00,000 - ₹25,00,000', '3-5 Years', 'Uncover vulnerabilities in Fortune 500 networks and web applications.', admin.id],
      ['Cloud Security Architect', 'Nebula Cyber', 'Bengaluru', 'Full-time', '₹35,00,000 - ₹50,00,000', '8+ Years', 'Design and implement secure cloud architectures in AWS and Azure environments.', admin.id],
      ['Junior Cybersecurity Analyst', 'DefendNet Systems', 'Mumbai', 'Full-time', '₹6,00,000 - ₹10,00,000', '0-2 Years', 'Great entry-level role monitoring SIEM alerts and assisting with vulnerability management.', admin.id]
    ];

    let jobIds = [];
    for (const job of jobs) {
      const info = insertJob.run(...job);
      jobIds.push(info.lastInsertRowid);
      console.log('Created cyber job:', job[0], job[4], job[5]);
    }

    // Insert Applications
    const insertApp = db.prepare('INSERT INTO applications (job_id, user_id, status) VALUES (?, ?, ?)');
    if (jobIds.length >= 2) {
      insertApp.run(jobIds[0], user.id, 'reviewed');
      insertApp.run(jobIds[3], user.id, 'pending');
      console.log('Created applications for user.');
    }

    console.log('Cyber Job seeding complete with INR salaries and diverse experience levels.');
  } catch (error) {
    console.error('Error seeding DB:', error);
  }
}

seed();
