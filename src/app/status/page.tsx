'use client';

import { useState, useEffect } from 'react';
import { Briefcase, Building, Clock, CheckCircle2, XCircle } from 'lucide-react';

export default function ApplicationStatus() {
  const [applications, setApplications] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          setUser(data.user);
          fetchApplications();
        } else {
          window.location.href = '/login';
        }
      });
  }, []);

  const fetchApplications = async () => {
    const res = await fetch('/api/applications');
    const data = await res.json();
    setApplications(data.applications || []);
  };

  const getStatusBadge = (status: string) => {
    switch(status.toLowerCase()) {
      case 'reviewed':
        return <span className="badge" style={{ background: 'rgba(0, 229, 255, 0.1)', color: 'var(--primary)', border: '1px solid var(--primary)' }}><CheckCircle2 size={14} className="mr-1" /> Reviewed</span>;
      case 'accepted':
        return <span className="badge" style={{ background: 'var(--success-bg)', color: 'var(--success)', border: '1px solid var(--success)' }}><CheckCircle2 size={14} className="mr-1" /> Accepted</span>;
      case 'rejected':
        return <span className="badge" style={{ background: 'var(--danger-bg)', color: 'var(--danger)', border: '1px solid var(--danger)' }}><XCircle size={14} className="mr-1" /> Rejected</span>;
      default:
        return <span className="badge" style={{ background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-main)', border: '1px solid var(--border)' }}><Clock size={14} className="mr-1" /> Pending</span>;
    }
  };

  if (!user) return <div className="text-center mt-8">Loading...</div>;

  return (
    <div className="container">
      <h1 className="mb-2">My Application Status</h1>
      <p className="text-muted mb-6">Track the progress of your job applications.</p>

      {applications.length === 0 ? (
        <div className="card text-center py-8">
          <Briefcase size={48} className="mx-auto mb-4 text-muted" />
          <h3>No applications yet</h3>
          <p className="text-muted mt-2">Start applying to jobs to see them here.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {applications.map(app => (
            <div key={app.id} className="card job-item items-center">
              <div className="flex gap-4 items-center">
                <div className="job-icon">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h3 className="mb-1">{app.title}</h3>
                  <div className="job-meta text-sm mt-0">
                    <div className="job-meta-item"><Building size={14} /> {app.company}</div>
                    <div className="job-meta-item">• Applied on {new Date(app.created_at).toLocaleDateString()}</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 md:mt-0">
                {getStatusBadge(app.status)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
