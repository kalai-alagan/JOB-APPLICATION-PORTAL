'use client';

import Link from 'next/link';
import { Briefcase, Bell, Search, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.user) setUser(data.user);
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/login');
  };

  if (pathname === '/login' || pathname === '/register') return null;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link href="/jobs" className="nav-brand">
          <div className="nav-logo-box">
            <Briefcase size={20} />
          </div>
          Job Apply
        </Link>

        {user && (
          <div className="nav-search">
            <Search size={18} />
            <input type="text" placeholder="Search jobs by title, company, location..." />
          </div>
        )}

        <div className="nav-links">
          {user ? (
            <>
              {user.role === 'admin' ? (
                <>
                  <Link href="/jobs" className={`nav-item ${pathname === '/jobs' ? 'active' : ''}`}>Manage Jobs</Link>
                  <Link href="/applications" className={`nav-item ${pathname === '/applications' ? 'active' : ''}`}>Applications</Link>
                </>
              ) : (
                <>
                  <Link href="/jobs" className={`nav-item ${pathname === '/jobs' ? 'active' : ''}`}>Job Openings</Link>
                  <Link href="/status" className={`nav-item ${pathname === '/status' ? 'active' : ''}`}>My Status</Link>
                </>
              )}
              <Link href="#" className="nav-item">Profile</Link>
              <button className="btn-ghost" style={{ border: 'none', padding: '8px', cursor: 'pointer', borderRadius: '50%' }}>
                <Bell size={20} />
              </button>
              
              <div className="flex items-center gap-3 ml-2 pl-4" style={{ borderLeft: '1px solid var(--border)' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)' }}>{user.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.role === 'admin' ? 'Admin' : 'Student/Employee'}</div>
                </div>
                <div className="avatar" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                  {user.name.charAt(0)}
                </div>
                <button onClick={handleLogout} className="btn-ghost" style={{ border: 'none', padding: '4px', cursor: 'pointer' }} title="Logout">
                  <LogOut size={20} />
                </button>
              </div>
            </>
          ) : (
            <div className="flex gap-4">
              <Link href="/login" className="btn btn-primary">Sign In</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
