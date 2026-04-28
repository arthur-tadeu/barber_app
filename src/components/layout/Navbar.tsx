import React from 'react';
import { Search, Bell, User, MessageSquare } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <header 
      className="navbar glass-effect"
      style={{
        height: 'var(--navbar-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 90,
        borderBottom: '1px solid var(--border-color)',
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
        borderRadius: 0
      }}
    >
      <div className="search-container flex items-center bg-white/5 border border-white/10 px-6 py-3 rounded-2xl w-[450px] focus-within:border-accent-blue/50 focus-within:bg-white/10 transition-all duration-300">
        <Search size={20} className="text-gray-500" />
        <input 
          type="text" 
          placeholder="Pesquisar agendamentos, clientes ou serviços..." 
          className="bg-transparent border-none outline-none text-sm text-white px-4 w-full font-medium"
        />
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-5">
          <button className="icon-btn group relative">
            <MessageSquare size={22} className="text-gray-400 group-hover:text-white transition-colors" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent-purple rounded-full border-2 border-[#090B10]"></span>
          </button>
          <button className="icon-btn group relative">
            <Bell size={22} className="text-gray-400 group-hover:text-white transition-colors" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent-blue rounded-full border-2 border-[#090B10]"></span>
          </button>
        </div>

        <div className="h-10 w-px bg-white/10"></div>

        <div className="flex items-center gap-4 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-white group-hover:text-accent-blue transition-colors">Arthur Tadeu</p>
            <p className="text-[10px] text-accent-blue font-extrabold uppercase tracking-widest mt-1">Admin Master</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-accent-gradient flex items-center justify-center border border-white/20 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
            <User size={24} className="text-white" />
          </div>
        </div>
      </div>

      <style>{`
        .icon-btn {
          background: none;
          border: none;
          cursor: pointer;
        }
      `}</style>
    </header>
  );
};

export default Navbar;
