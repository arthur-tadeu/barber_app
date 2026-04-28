import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import Dashboard from './pages/Dashboard';
import Agendamentos from './pages/Agendamentos';
import Clientes from './pages/Clientes';
import Servicos from './pages/Servicos';
import Barbeiros from './pages/Barbeiros';

// Placeholder pages for others
const Financeiro = () => <div className="p-8"><h2 className="text-2xl font-bold text-white">Financeiro</h2><p className="text-gray-400 mt-2">Página em desenvolvimento...</p></div>;
const Relatorios = () => <div className="p-8"><h2 className="text-2xl font-bold text-white">Relatórios</h2><p className="text-gray-400 mt-2">Página em desenvolvimento...</p></div>;
const Configuracoes = () => <div className="p-8"><h2 className="text-2xl font-bold text-white">Configurações</h2><p className="text-gray-400 mt-2">Página em desenvolvimento...</p></div>;

const App: React.FC = () => {
  return (
    <Router>
      <div className="app-container" style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
        <main 
          className="main-content" 
          style={{ 
            flex: 1, 
            marginLeft: 'var(--sidebar-width)', 
            transition: 'var(--transition-smooth)',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <Navbar />
          <div className="page-content" style={{ padding: '2rem', flex: 1 }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/agendamentos" element={<Agendamentos />} />
              <Route path="/clientes" element={<Clientes />} />
              <Route path="/barbeiros" element={<Barbeiros />} />
              <Route path="/servicos" element={<Servicos />} />
              <Route path="/financeiro" element={<Financeiro />} />
              <Route path="/relatorios" element={<Relatorios />} />
              <Route path="/configuracoes" element={<Configuracoes />} />
            </Routes>
          </div>
        </main>
      </div>
      
      <style>{`
        /* Handling sidebar collapse margin */
        aside.collapsed + main {
          margin-left: var(--sidebar-collapsed-width) !important;
        }
      `}</style>
    </Router>
  );
};

export default App;
