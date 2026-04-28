import React from 'react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Calendar, 
  DollarSign, 
  Plus,
  UserPlus,
  Scissors
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { revenueData, barbers, clients } from '../data/mockData';
import Modal from '../components/ui/Modal';
import { fetchStats, fetchAppointments } from '../data/api';

const StatCard = ({ title, value, trend, icon, isPositive }: any) => (
  <Card className="animate-fade-in">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-gray-400 text-sm font-medium">{title}</p>
        <h3 className="text-2xl font-bold mt-2 text-white">{value}</h3>
        <div className={`flex items-center gap-1 mt-2 text-xs font-bold ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{trend}</span>
        </div>
      </div>
      <div className="p-3 bg-white/5 rounded-2xl text-accent-blue border border-white/10">
        {icon}
      </div>
    </div>
  </Card>
);

const Dashboard: React.FC = () => {
  const [isAptModalOpen, setAptModalOpen] = React.useState(false);
  const [stats, setStats] = React.useState<any>(null);
  const [aptList, setAptList] = React.useState<any[]>([]);

  React.useEffect(() => {
    fetchStats().then(setStats).catch(console.error);
    fetchAppointments().then(setAptList).catch(console.error);
  }, []);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Dashboard Overview</h2>
          <p className="text-gray-400 text-sm">Bem-vindo de volta, aqui está o resumo do dia.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setAptModalOpen(true)}
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-xl border border-white/10 transition-all font-medium"
          >
            <Plus size={18} />
            Novo Agendamento
          </button>
          <button className="flex items-center gap-2 bg-accent-gradient text-white px-6 py-2 rounded-xl transition-all font-semibold shadow-lg shadow-blue-500/20 hover:scale-[1.02]">
            Gerar Relatório
          </button>
        </div>
      </div>

      {/* Modal for New Appointment */}
      <Modal 
        isOpen={isAptModalOpen} 
        onClose={() => setAptModalOpen(false)} 
        title="Novo Agendamento"
        footer={
          <>
            <button onClick={() => setAptModalOpen(false)} className="px-6 py-2 rounded-xl text-gray-400 font-bold hover:text-white">Cancelar</button>
            <button className="bg-accent-gradient text-white px-8 py-2 rounded-xl font-bold shadow-lg shadow-blue-500/20">Confirmar</button>
          </>
        }
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase">Cliente</label>
            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-blue transition-all">
              <option value="">Selecione um cliente...</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase">Barbeiro</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-blue transition-all">
                {barbers.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase">Horário</label>
              <input type="time" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-blue transition-all" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase">Serviço</label>
            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-blue transition-all">
              <option value="">Corte Social - R$ 50,00</option>
              <option value="">Degradê - R$ 60,00</option>
              <option value="">Barba Terapia - R$ 45,00</option>
              <option value="">Combo Completo - R$ 85,00</option>
            </select>
          </div>
        </div>
      </Modal>

      {/* KPI Cards */}
      <div className="dashboard-grid">
        <StatCard 
          title="Receita Hoje" 
          value={stats?.receitaHoje || "Carregando..."} 
          trend="+12% vs ontem" 
          icon={<DollarSign size={24} />} 
          isPositive={true} 
        />
        <StatCard 
          title="Agendamentos" 
          value={stats?.agendamentosHoje?.toString() || "..."} 
          trend="+3 novos" 
          icon={<Calendar size={24} />} 
          isPositive={true} 
        />
        <StatCard 
          title="Clientes Novos" 
          value={stats?.clientesNovos?.toString() || "..."} 
          trend="Esta semana" 
          icon={<Users size={24} />} 
          isPositive={true} 
        />
        <StatCard 
          title="Taxa de Retorno" 
          value={stats?.taxaRetorno || "..."} 
          trend="-2% vs mês pass." 
          icon={<UserPlus size={24} />} 
          isPositive={false} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2" title="Desempenho de Vendas" subtitle="Volume de receita diária no último mês">
          <div style={{ height: '350px', width: '100%', marginTop: '2rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F8EF7" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#4F8EF7" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#94A3B8" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#94A3B8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748B', fontSize: 13, fontWeight: 600}} 
                  dy={15}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748B', fontSize: 13}} 
                  tickFormatter={(val) => `R$ ${val}`}
                />
                <Tooltip 
                  cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }}
                  contentStyle={{ 
                    backgroundColor: '#090B10', 
                    borderRadius: '16px', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                    padding: '12px 16px'
                  }}
                  itemStyle={{ color: '#4F8EF7', fontWeight: 700 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#4F8EF7" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                  animationDuration={1500}
                />
                <Area 
                  type="monotone" 
                  dataKey="previous" 
                  stroke="rgba(148,163,184,0.3)" 
                  strokeWidth={2}
                  strokeDasharray="8 8"
                  fill="url(#colorPrev)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Top Barbers */}
        <Card title="Top Barbeiros" subtitle="Ranking de desempenho hoje">
          <div className="space-y-6 mt-4">
            {barbers.map((barber, index) => (
              <div key={barber.id} className="flex items-center gap-4">
                <div className="relative">
                  <img src={barber.avatar} alt={barber.name} className="w-12 h-12 rounded-xl object-cover border border-white/10" />
                  <div className="absolute -top-2 -left-2 w-5 h-5 bg-accent-gradient rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-[#0F1117]">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-semibold text-white">{barber.name}</p>
                    <p className="text-xs text-accent-blue font-bold">{barber.cutsToday} cortes</p>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent-gradient" 
                      style={{ width: `${(barber.cutsToday / 10) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-wider">
                    Receita: R$ {barber.revenueGenerated.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Real Table */}
        <Card className="lg:col-span-2" title="Agendamentos de Hoje" headerAction={
          <button className="text-accent-blue text-sm font-bold hover:underline">Ver todos</button>
        }>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 text-xs uppercase tracking-wider font-bold">
                  <th className="pb-4 px-2">Horário</th>
                  <th className="pb-4 px-2">Cliente</th>
                  <th className="pb-4 px-2">Barbeiro</th>
                  <th className="pb-4 px-2">Serviço</th>
                  <th className="pb-4 px-2">Valor</th>
                  <th className="pb-4 px-2">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {aptList.map((apt) => (
                  <tr key={apt.id} className="border-t border-white/5 group hover:bg-white/5 transition-colors">
                    <td className="py-4 px-2 text-white font-medium">{apt.time}</td>
                    <td className="py-4 px-2 text-white font-semibold">{apt.client}</td>
                    <td className="py-4 px-2 text-gray-400">{apt.barber}</td>
                    <td className="py-4 px-2 text-gray-400">{apt.service}</td>
                    <td className="py-4 px-2 text-white font-bold">R$ {apt.value.toFixed(2)}</td>
                    <td className="py-4 px-2">
                      <Badge variant={
                        apt.status === 'Concluído' ? 'success' : 
                        apt.status === 'Confirmado' ? 'info' : 
                        apt.status === 'Pendente' ? 'warning' : 'danger'
                      }>
                        {apt.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Recent Clients */}
        <Card title="Novos Clientes" subtitle="Recentes no BarberPro">
          <div className="space-y-6 mt-4">
            {clients.slice(0, 5).map((client) => (
              <div key={client.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-gray-400 font-bold">
                    {client.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{client.name}</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Último: {client.lastVisit}</p>
                  </div>
                </div>
                <Badge variant={client.loyaltyBadge === 'VIP' ? 'primary' : client.loyaltyBadge === 'Recorrente' ? 'success' : 'info'}>
                  {client.loyaltyBadge}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <style>{`
        .grid-cols-1 { display: grid; grid-template-columns: 1fr; }
        @media (min-width: 1024px) {
          .lg\\:grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
          .lg\\:col-span-2 { grid-column: span 2 / span 2; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
