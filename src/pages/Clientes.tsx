import React from 'react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { 
  Users, 
  Search, 
  Plus, 
  MoreVertical, 
  Phone, 
  Mail, 
  Trash2, 
  Edit2,
  ExternalLink
} from 'lucide-react';
import { clients } from '../data/mockData';

const Clientes: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Clientes</h2>
          <p className="text-gray-400 text-sm">Base total de {clients.length} clientes cadastrados.</p>
        </div>
        <button className="flex items-center gap-2 bg-accent-gradient text-white px-6 py-2 rounded-xl font-semibold hover:scale-[1.02] transition-all">
          <Plus size={18} />
          Adicionar Cliente
        </button>
      </div>

      <Card className="p-0">
        <div className="p-6 border-bottom border-white/5 flex items-center justify-between">
          <div className="flex items-center bg-white/5 border border-white/10 px-4 py-2 rounded-xl w-full max-w-md focus-within:border-accent-blue/50">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Pesquisar por nome, CPF ou telefone..." 
              className="bg-transparent border-none outline-none text-sm text-white px-3 w-full"
            />
          </div>
          <div className="flex gap-2">
            <Badge variant="primary">Total: 480</Badge>
            <Badge variant="success">Ativos: 452</Badge>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-xs uppercase tracking-wider font-bold">
                <th className="py-4 px-6">Avatar</th>
                <th className="py-4 px-6">Nome</th>
                <th className="py-4 px-6">Telefone</th>
                <th className="py-4 px-6">Última Visita</th>
                <th className="py-4 px-6">Gasto Total</th>
                <th className="py-4 px-6">Fidelidade</th>
                <th className="py-4 px-6 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {clients.map((client) => (
                <tr key={client.id} className="border-t border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6">
                    <div className="w-10 h-10 rounded-xl bg-accent-gradient flex items-center justify-center text-white font-bold border border-white/10">
                      {client.name.charAt(0)}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-white font-semibold">{client.name}</p>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">ID: #CL-{client.id}</p>
                  </td>
                  <td className="py-4 px-6 text-gray-400">
                    <div className="flex items-center gap-2">
                      <Phone size={14} className="text-accent-blue" />
                      {client.phone}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-300 font-medium">{client.lastVisit}</td>
                  <td className="py-4 px-6 text-white font-bold">R$ {client.totalSpent.toFixed(2)}</td>
                  <td className="py-4 px-6">
                    <Badge variant={client.loyaltyBadge === 'VIP' ? 'primary' : client.loyaltyBadge === 'Recorrente' ? 'success' : 'info'}>
                      {client.loyaltyBadge}
                    </Badge>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all" title="Ver Perfil">
                        <ExternalLink size={18} />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-accent-blue hover:bg-white/5 rounded-lg transition-all" title="Editar">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-rose-500 hover:bg-white/5 rounded-lg transition-all" title="Excluir">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 border-t border-white/5 flex items-center justify-between text-sm text-gray-500">
          <p>Mostrando 1 a 5 de 480 clientes</p>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1 rounded-lg border border-white/5 hover:bg-white/5 disabled:opacity-30">Anterior</button>
            <button className="px-3 py-1 rounded-lg bg-accent-blue text-white font-bold">1</button>
            <button className="px-3 py-1 rounded-lg border border-white/5 hover:bg-white/5">2</button>
            <button className="px-3 py-1 rounded-lg border border-white/5 hover:bg-white/5">3</button>
            <button className="px-3 py-1 rounded-lg border border-white/5 hover:bg-white/5">Próximo</button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Clientes;
