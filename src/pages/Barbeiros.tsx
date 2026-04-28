import React from 'react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { 
  DollarSign, 
  Scissors, 
  Star,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { fetchBarbers } from '../data/api';

const Barbeiros: React.FC = () => {
  const [barberList, setBarberList] = React.useState<any[]>([]);
  const [selectedBarber, setSelectedBarber] = React.useState<any>(null);

  React.useEffect(() => {
    fetchBarbers().then(setBarberList).catch(console.error);
  }, []);

  const sortedBarbers = [...barberList].sort((a, b) => b.revenueGenerated - a.revenueGenerated);

  if (selectedBarber) {
    return (
      <div className="space-y-8 animate-fade-in">
        <button 
          onClick={() => setSelectedBarber(null)}
          className="flex items-center gap-2 text-gray-400 font-bold hover:text-white bg-white/5 px-4 py-2 rounded-xl transition-all"
        >
          <ChevronLeft size={20} />
          Voltar para equipe
        </button>

        <div className="flex items-center gap-6">
          <img src={selectedBarber.avatar} className="w-32 h-32 rounded-3xl object-cover border-4 border-white/10 shadow-xl" />
          <div>
            <h3 className="text-3xl font-bold text-white">{selectedBarber.name}</h3>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1 text-amber-500 bg-amber-500/10 px-3 py-1 rounded-lg">
                <Star size={16} fill="currentColor" />
                <span className="font-bold">{selectedBarber.rating}</span>
              </div>
              <span className="text-gray-500">•</span>
              <span className="text-gray-400 text-sm">{selectedBarber.reviews?.length || 0} avaliações</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="flex flex-col gap-2">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Cortes Realizados Hoje</p>
            <p className="text-3xl font-bold text-white">{selectedBarber.cutsToday}</p>
          </Card>
          <Card className="flex flex-col gap-2">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Faturamento Total</p>
            <p className="text-3xl font-bold text-accent-blue">R$ {selectedBarber.revenueGenerated.toFixed(2)}</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-bold text-gray-500 uppercase mb-4 tracking-widest">Gastos / Consumo</h4>
            <div className="space-y-3">
              {selectedBarber.expenses?.map((expense: any, idx: number) => (
                <div key={idx} className="flex justify-between items-center p-4 rounded-xl bg-rose-500/5 border border-rose-500/10 hover:bg-rose-500/10 transition-colors">
                  <span className="text-sm text-gray-300 font-medium">{expense.item}</span>
                  <span className="text-sm font-bold text-rose-500">{expense.valor}</span>
                </div>
              ))}
              {!selectedBarber.expenses?.length && <p className="text-sm text-gray-500">Nenhum gasto registrado.</p>}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-500 uppercase mb-4 tracking-widest">Avaliações Recentes</h4>
            <div className="space-y-4">
              {selectedBarber.reviews?.map((review: string, idx: number) => (
                <div key={idx} className="p-5 rounded-2xl bg-white/5 border border-white/5 italic text-sm text-gray-300 shadow-sm">
                  "{review}"
                </div>
              ))}
              {!selectedBarber.reviews?.length && <p className="text-sm text-gray-500">Nenhuma avaliação.</p>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Equipe de Barbeiros</h2>
          <p className="text-gray-400 text-sm">Gerencie o desempenho dos seus profissionais.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Scissors size={18} />
          Novo Barbeiro
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Barbers Grid (Takes up 3/4 of space) */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {barberList.map((barber) => (
            <div key={barber.id} className="glass-effect rounded-2xl p-0 overflow-hidden flex flex-col h-full group hover:border-accent-blue/30 transition-all">
              <div className="p-6 flex-1">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="relative mb-4 group-hover:scale-105 transition-transform duration-300">
                    <img 
                      src={barber.avatar} 
                      alt={barber.name} 
                      className="w-24 h-24 rounded-3xl object-cover border-4 border-white/10 shadow-xl" 
                    />
                    <div className="absolute -bottom-2 -right-2 bg-accent-blue text-white p-1.5 rounded-xl border-4 border-[#0F1117] shadow-lg">
                      <Star size={14} fill="currentColor" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{barber.name}</h3>
                  <Badge variant="info" className="text-[10px] uppercase tracking-widest px-3">Profissional Especialista</Badge>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors gap-2">
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500"><DollarSign size={16} /></div>
                      <span className="text-xs font-bold text-gray-500 uppercase">Faturamento</span>
                    </div>
                    <span className="text-sm font-bold text-white truncate break-all">R$ {barber.revenueGenerated.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-accent-blue/5 border border-accent-blue/10 gap-2">
                    <span className="text-xs font-bold text-accent-blue uppercase shrink-0">Comissão ({barber.commissionRate}%)</span>
                    <span className="text-sm font-bold text-white truncate break-all">R$ {barber.commission.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setSelectedBarber(barber)}
                className="w-full py-5 bg-accent-blue/10 hover:bg-accent-blue/20 text-[11px] font-extrabold text-accent-blue transition-all uppercase tracking-[2px] flex items-center justify-center gap-3 border-t border-accent-blue/20"
              >
                Ver Perfil Completo
                <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Small Square Ranking (Takes up 1/4 of space on the right) */}
        <div className="lg:col-span-1">
          <Card className="p-6 aspect-square flex flex-col" title="Top Vendas">
            <div className="space-y-3 mt-4 flex-1 flex flex-col justify-center">
              {sortedBarbers.slice(0, 5).map((barber, index) => (
                <div key={barber.id} className="flex items-center gap-4 py-2 hover:bg-white/5 p-2 rounded-xl transition-all cursor-default">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shadow-lg ${
                    index === 0 ? 'bg-amber-500 text-white shadow-amber-500/20' : 
                    index === 1 ? 'bg-gray-400 text-white shadow-gray-400/20' : 
                    index === 2 ? 'bg-orange-600 text-white shadow-orange-600/20' : 'bg-white/5 text-gray-500'
                  }`}>
                    {index + 1}
                  </div>
                  <p className="text-base font-bold text-white truncate">{barber.name}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Barbeiros;
