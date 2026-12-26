import { NavLink } from 'react-router-dom';
import {
  BsBarChart, BsBook, BsColumnsGap, BsPeople, BsPersonPlus, BsPersonVcard,
} from 'react-icons/bs';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">S</div>
        <div>
          <strong>Student MS</strong>
          <span>Administration</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <BsColumnsGap />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/students" end className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <BsPeople />
          <span>Students</span>
        </NavLink>
        <NavLink to="/students/add" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <BsPersonPlus />
          <span>Add Student</span>
        </NavLink>
        <NavLink to="/courses" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <BsBook />
          <span>Courses</span>
        </NavLink>
        <NavLink to="/reports" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <BsBarChart />
          <span>Reports</span>
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <BsPersonVcard />
          <span>Profile / Settings</span>
        </NavLink>
      </nav>
    </aside>
  );
}
