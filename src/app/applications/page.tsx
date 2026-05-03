'use client';

import { useState, useEffect } from 'react';
import { Users, Briefcase, Mail } from 'lucide-react';

export default function AdminApplications() {
  const [applications, setApplications] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.user && data.user.role === 'admin') {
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

  const handleStatusChange = async (id: string, newStatus: string) => {
    const res = await fetch(`/api/applications/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    
    if (res.ok) {
      fetchApplications();
    } else {
      alert('Failed to update status');
    }
  };

  if (!user) return <div className="text-center mt-8">Loading...</div>;

  return (
    <div className="container">
      <div className="flex items-center gap-3 mb-6">
        <Users size={28} className="text-primary" />
        <h1 className="mb-0">Candidate Applications</h1>
      </div>
      <p className="text-muted mb-8">Review and manage candidates who have applied to your open roles.</p>

      {applications.length === 0 ? (
        <div className="card text-center py-8">
          <Users size={48} className="mx-auto mb-4 text-muted" />
          <h3>No applications yet</h3>
          <p className="text-muted mt-2">When candidates apply, their applications will appear here.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {applications.map(app => (
            <div key={app.id} className="card job-item flex-row items-center justify-between">
              <div className="flex gap-4 items-center flex-1">
                <div className="avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                  {app.applicant_name.charAt(0)}
                </div>
                <div>
                  <h3 className="mb-1" style={{ fontSize: '16px' }}>{app.applicant_name}</h3>
                  <div className="job-meta text-sm mt-0 mb-1">
                    <div className="job-meta-item"><Mail size={14} /> {app.applicant_email}</div>
                  </div>
                  <div className="job-meta text-xs mt-0">
                    <div className="job-meta-item"><Briefcase size={12} className="text-primary" /> Applied for: <strong>{app.title}</strong></div>
                    <div className="job-meta-item">• {new Date(app.created_at).toLocaleDateString()}</div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-2 mt-4 md:mt-0" style={{ width: '200px' }}>
                <label className="text-xs font-semibold text-muted uppercase">Status</label>
                <select 
                  className="form-input" 
                  value={app.status} 
                  onChange={(e) => handleStatusChange(app.id, e.target.value)}
                  style={{ 
                    padding: '6px 10px', 
                    background: app.status === 'accepted' ? 'var(--success-bg)' : app.status === 'rejected' ? 'var(--danger-bg)' : app.status === 'reviewed' ? 'rgba(0, 229, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                    borderColor: app.status === 'accepted' ? 'var(--success)' : app.status === 'rejected' ? 'var(--danger)' : app.status === 'reviewed' ? 'var(--primary)' : 'var(--border)',
                    color: app.status === 'accepted' ? 'var(--success)' : app.status === 'rejected' ? 'var(--danger)' : app.status === 'reviewed' ? 'var(--primary)' : 'var(--text-main)',
                    fontWeight: 600
                  }}
                >
                  <option value="pending">Pending</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
