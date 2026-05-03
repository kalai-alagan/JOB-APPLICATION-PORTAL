import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import db from '@/lib/db';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let applications;
  if (session.role === 'admin') {
    // Admin sees all applications for jobs they posted
    applications = db.prepare(`
      SELECT applications.*, jobs.title, jobs.company, users.name as applicant_name, users.email as applicant_email
      FROM applications
      JOIN jobs ON applications.job_id = jobs.id
      JOIN users ON applications.user_id = users.id
      WHERE jobs.posted_by = ?
      ORDER BY applications.created_at DESC
    `).all(session.id);
  } else {
    // User sees their own applications
    applications = db.prepare(`
      SELECT applications.*, jobs.title, jobs.company, jobs.location
      FROM applications
      JOIN jobs ON applications.job_id = jobs.id
      WHERE applications.user_id = ?
      ORDER BY applications.created_at DESC
    `).all(session.id);
  }

  return NextResponse.json({ applications });
}
