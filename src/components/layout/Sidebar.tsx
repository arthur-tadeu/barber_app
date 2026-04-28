import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutGrid, 
  Calendar, 
  Users, 
  Scissors, 
  ListOrdered, 
  DollarSign, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ScissorsLineDashed,
  LayoutDashboard
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { icon: <LayoutGrid size={22} />, label: 'Dashboard', path: '/' },
    { icon: <Calendar size={22} />, label: 'Agendamentos', path: '/agendamentos' },
    { icon: <Users size={22} />, label: 'Clientes', path: '/clientes' },
    { icon: <Scissors size={22} />, label: 'Barbeiros', path: '/barbeiros' },
    { icon: <ListOrdered size={22} />, label: 'Serviços', path: '/servicos' },
    { icon: <DollarSign size={22} />, label: 'Financeiro', path: '/financeiro' },
    { icon: <BarChart3 size={22} />, label: 'Relatórios', path: '/relatorios' },
    { icon: <Settings size={22} />, label: 'Configurações', path: '/configuracoes' },
  ];

  return (
    <aside 
      className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}
      style={{
        width: isCollapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
        backgroundColor: 'var(--bg-sidebar)',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 100,
        transition: 'var(--transition-smooth)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem 0'
      }}
    >
      <div className="sidebar-logo flex flex-col items-start px-8 mb-8">
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Barber<span style={{ color: '#4F8EF7' }}>Pro</span>
        </h1>
      </div>

      <div className="h-px w-full bg-white/5 mb-8"></div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `nav-link flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive ? 'nav-link-active' : 'text-gray-400 font-medium hover:text-white hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`icon-container flex items-center justify-center ${isActive ? 'text-white' : 'text-gray-500'}`}>
                  {item.icon}
                </div>
                {!isCollapsed && <span className={`text-sm ${isActive ? 'font-bold' : ''}`}>{item.label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <style>{`
        .sidebar { overflow: visible; }
        .nav-link-active {
          background: rgba(255, 255, 255, 0.05);
          color: white !important;
        }
        .icon-container { min-width: 24px; }
      `}</style>
    </aside>
  );
};

export default Sidebar;
