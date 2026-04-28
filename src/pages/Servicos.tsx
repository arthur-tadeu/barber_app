import React from 'react';
import Card from '../components/ui/Card';
import { 
  Plus, 
  Clock, 
  DollarSign, 
  Edit2, 
  Trash2, 
  Scissors,
  Bookmark
} from 'lucide-react';
import { services } from '../data/mockData';

const Servicos: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Serviços</h2>
          <p className="text-gray-400 text-sm">Configure o catálogo de serviços e preços da sua barbearia.</p>
        </div>
        <button className="flex items-center gap-2 bg-accent-gradient text-white px-6 py-2 rounded-xl font-semibold hover:scale-[1.02] transition-all">
          <Plus size={18} />
          Novo Serviço
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card key={service.id} className="group hover:border-accent-blue/30 transition-all p-0 overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-2xl bg-white/5 text-accent-blue border border-white/10 group-hover:bg-accent-blue group-hover:text-white transition-all duration-300">
                  <Scissors size={24} />
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all"><Edit2 size={16} /></button>
                  <button className="p-2 text-gray-500 hover:text-rose-500 hover:bg-white/5 rounded-lg transition-all"><Trash2 size={16} /></button>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
              <p className="text-gray-400 text-sm line-clamp-2 min-h-[40px] mb-6">{service.description}</p>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Clock size={16} />
                    <span className="text-xs font-bold uppercase">Duração</span>
                  </div>
                  <span className="text-sm font-bold text-white">{service.duration}</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2 text-gray-400">
                    <DollarSign size={16} />
                    <span className="text-xs font-bold uppercase">Preço</span>
                  </div>
                  <span className="text-sm font-bold text-accent-blue">R$ {service.price.toFixed(2)}</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Bookmark size={16} />
                    <span className="text-xs font-bold uppercase">Categoria</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-300">{service.category}</span>
                </div>
              </div>
            </div>
            
            <button className="w-full py-4 text-sm font-bold text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 transition-all border-t border-white/5">
              Configurações Avançadas
            </button>
          </Card>
        ))}
      </div>

      <style>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Servicos;
