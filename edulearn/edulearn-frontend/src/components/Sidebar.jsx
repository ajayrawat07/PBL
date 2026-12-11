import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Award,
  TrendingUp,
  User,
  PlusCircle,
  Users,
  BarChart3,
  Layers,
  CheckCircle2,
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useAuth();

  const studentLinks = [
    { to: '/student', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/student/courses', label: 'My Courses', icon: BookOpen },
    { to: '/student/assignments', label: 'Assignments', icon: FileText },
    { to: '/student/exams', label: 'Online Exams', icon: Award },
    { to: '/student/certificates', label: 'E-Certificates', icon: Award },
    { to: '/student/progress', label: 'Learning Progress', icon: TrendingUp },
    { to: '/student/profile', label: 'My Profile', icon: User },
  ];

  const facultyLinks = [
    { to: '/faculty', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/faculty/courses', label: 'My Courses', icon: BookOpen },
    { to: '/faculty/courses/create', label: 'Create Course', icon: PlusCircle },
    { to: '/faculty/assignments', label: 'Submissions & Grading', icon: CheckCircle2 },
    { to: '/faculty/exams', label: 'Exams & Quizzes', icon: Award },
  ];

  const adminLinks = [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/users', label: 'User Management', icon: Users },
    { to: '/admin/courses', label: 'Course Directory', icon: Layers },
    { to: '/admin/stats', label: 'Platform Analytics', icon: BarChart3 },
  ];

  let links = studentLinks;
  let roleTitle = 'Student Portal';
  if (user?.role === 'FACULTY') {
    links = facultyLinks;
    roleTitle = 'Faculty Hub';
  } else if (user?.role === 'ADMIN') {
    links = adminLinks;
    roleTitle = 'Admin Console';
  }

  return (
    <aside className="dashboard-sidebar">
      <div style={{ padding: '0 8px 16px 8px', borderBottom: '1px solid var(--border-color)', marginBottom: '8px' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {roleTitle}
        </span>
      </div>

      {links.map((link) => {
        const Icon = link.icon;
        return (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Icon size={18} />
            <span>{link.label}</span>
          </NavLink>
        );
      })}
    </aside>
  );
};

export default Sidebar;
