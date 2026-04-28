import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { 
  Calendar as CalendarIcon, 
  Search, 
  Filter, 
  Plus, 
  LayoutList, 
  ChevronLeft, 
  ChevronRight,
  MoreVertical,
  Clock,
  User,
  Scissors
} from 'lucide-react';
import { appointments } from '../data/mockData';

const Agendamentos: React.FC = () => {
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('list');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Agendamentos</h2>
          <p className="text-gray-400 text-sm">Gerencie o fluxo de atendimento da sua barbearia.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex bg-white/5 border border-white/10 p-1 rounded-xl">
            <button 
              onClick={() => setViewMode('calendar')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'calendar' ? 'bg-accent-blue text-white' : 'text-gray-400 hover:text-white'}`}
            >
              <CalendarIcon size={18} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-accent-blue text-white' : 'text-gray-400 hover:text-white'}`}
            >
              <LayoutList size={18} />
            </button>
          </div>
          <button className="flex items-center gap-2 bg-accent-gradient text-white px-6 py-2 rounded-xl font-semibold hover:scale-[1.02] transition-all">
            <Plus size={18} />
            Novo Agendamento
          </button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-4 flex-1 min-w-[300px]">
            <div className="flex items-center bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex-1 focus-within:border-accent-blue/50">
              <Search size={18} className="text-gray-400" />
              <input 
                type="text" 
                placeholder="Buscar por cliente ou serviço..." 
                className="bg-transparent border-none outline-none text-sm text-white px-3 w-full"
              />
            </div>
            <button className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-white text-sm hover:bg-white/10 transition-all font-medium">
              <Filter size={18} />
              Filtros Avançados
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-white">
              <button className="p-2 hover:bg-white/5 rounded-lg"><ChevronLeft size={18} /></button>
              <span className="font-semibold px-2">26 Abril, 2026</span>
              <button className="p-2 hover:bg-white/5 rounded-lg"><ChevronRight size={18} /></button>
            </div>
          </div>
        </div>
      </Card>

      {viewMode === 'list' ? (
        <div className="space-y-4">
          {appointments.map((apt) => (
            <Card key={apt.id} className="p-0 overflow-hidden hover:border-accent-blue/30 transition-all cursor-pointer group">
              <div className="flex items-center p-4 gap-6">
                <div className="flex flex-col items-center justify-center min-w-[80px] border-r border-white/5 pr-6">
                  <span className="text-xl font-bold text-white">{apt.time}</span>
                  <span className="text-[10px] text-gray-500 uppercase font-bold">Início</span>
                </div>
                
                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-bold uppercase">Cliente</p>
                      <p className="text-sm font-semibold text-white">{apt.client}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
                      <Scissors size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-bold uppercase">Barbeiro</p>
                      <p className="text-sm font-semibold text-white">{apt.barber}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-bold uppercase">Serviço</p>
                      <p className="text-sm font-semibold text-white">{apt.service}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6">
                    <div className="text-right">
                      <p className="text-xs text-gray-500 font-bold uppercase">Valor</p>
                      <p className="text-sm font-bold text-white">R$ {apt.value.toFixed(2)}</p>
                    </div>
                    <Badge variant={
                      apt.status === 'Concluído' ? 'success' : 
                      apt.status === 'Confirmado' ? 'info' : 
                      apt.status === 'Pendente' ? 'warning' : 'danger'
                    }>
                      {apt.status}
                    </Badge>
                  </div>
                </div>

                <button className="p-2 text-gray-500 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                  <MoreVertical size={20} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="h-[600px] flex items-center justify-center">
          <div className="text-center">
            <CalendarIcon size={64} className="text-gray-700 mb-4 mx-auto" />
            <h3 className="text-xl font-bold text-white">Calendário Interativo</h3>
            <p className="text-gray-400 max-w-sm mt-2">O modo calendário permite visualizar a ocupação semanal de cada barbeiro.</p>
            <button className="mt-6 text-accent-blue font-bold hover:underline" onClick={() => setViewMode('list')}>Voltar para lista</button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Agendamentos;
