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

    // Insert Jobs
    const insertJob = db.prepare('INSERT INTO jobs (title, company, location, type, description, posted_by) VALUES (?, ?, ?, ?, ?, ?)');
    const jobs = [
      ['Senior Frontend Developer (React)', 'TechWave Solutions', 'San Francisco, CA', 'Full-time', 'We are looking for an experienced React developer to lead our frontend team.', admin.id],
      ['Full Stack Node.js & React Developer', 'Nova Digital Systems', 'Austin, TX (Remote)', 'Full-time', 'Join our dynamic team building next-generation web applications.', admin.id],
      ['Junior Product Designer / UI Expert', 'PixelForge Studio', 'New York, NY', 'Full-time', 'Exciting opportunity for a fresh designer to work on high-impact projects.', admin.id]
    ];

    let jobIds = [];
    for (const job of jobs) {
      // check if job exists to avoid duplicates if run multiple times
      const existing = db.prepare('SELECT id FROM jobs WHERE title = ?').get(job[0]);
      if (!existing) {
        const info = insertJob.run(...job);
        jobIds.push(info.lastInsertRowid);
        console.log('Created job:', job[0]);
      } else {
        jobIds.push(existing.id);
      }
    }

    // Insert Applications
    const insertApp = db.prepare('INSERT OR IGNORE INTO applications (job_id, user_id, status) VALUES (?, ?, ?)');
    if (jobIds.length >= 2) {
      insertApp.run(jobIds[0], user.id, 'reviewed');
      insertApp.run(jobIds[1], user.id, 'pending');
      console.log('Created applications for user.');
    }

    console.log('Job seeding complete.');
  } catch (error) {
    console.error('Error seeding DB:', error);
  }
}

seed();
