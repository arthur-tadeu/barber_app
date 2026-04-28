export interface Appointment {
  id: string;
  time: string;
  client: string;
  barber: string;
  service: string;
  value: number;
  status: 'Confirmado' | 'Pendente' | 'Concluído' | 'Cancelado';
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  lastVisit: string;
  totalSpent: number;
  loyaltyBadge: 'Novo' | 'Recorrente' | 'VIP';
  avatar?: string;
}

export interface Barber {
  id: string;
  name: string;
  avatar: string;
  cutsToday: number;
  revenueGenerated: number;
  commission: number; // calculated field
  commissionRate: number; // percentage
  returnRate: number; // percentage
  rating: number;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  category: string;
}

export const appointments: Appointment[] = [
  { id: '1', time: '09:00', client: 'Gabriel Santos', barber: 'Luiz Silva', service: 'Corte + Barba', value: 85.00, status: 'Concluído' },
  { id: '2', time: '10:00', client: 'Ricardo Oliveira', barber: 'André Souza', service: 'Corte Social', value: 50.00, status: 'Concluído' },
  { id: '3', time: '11:30', client: 'Mateus Pereira', barber: 'Luiz Silva', service: 'Degradê', value: 60.00, status: 'Confirmado' },
  { id: '4', time: '13:00', client: 'Lucas Almeida', barber: 'Felipe Costa', service: 'Barba Terapia', value: 45.00, status: 'Confirmado' },
  { id: '5', time: '14:30', client: 'Thiago Souza', barber: 'André Souza', service: 'Corte + Sobrancelha', value: 70.00, status: 'Pendente' },
  { id: '6', time: '16:00', client: 'Bruno Fernandes', barber: 'Felipe Costa', service: 'Corte Kids', value: 40.00, status: 'Confirmado' },
  { id: '7', time: '17:30', client: 'Paulo Silveira', barber: 'Luiz Silva', service: 'Pigmentação', value: 120.00, status: 'Pendente' },
  { id: '8', time: '19:00', client: 'Marcos Vinícius', barber: 'André Souza', service: 'Corte + Barba', value: 85.00, status: 'Confirmado' },
];

export const clients: Client[] = [
  { id: '1', name: 'Gabriel Santos', phone: '(11) 98888-7777', lastVisit: '10/04/2026', totalSpent: 1250.00, loyaltyBadge: 'VIP' },
  { id: '2', name: 'Ricardo Oliveira', phone: '(11) 97777-6666', lastVisit: '15/04/2026', totalSpent: 450.00, loyaltyBadge: 'Recorrente' },
  { id: '3', name: 'Mateus Pereira', phone: '(11) 96666-5555', lastVisit: '20/04/2026', totalSpent: 85.00, loyaltyBadge: 'Novo' },
  { id: '4', name: 'Lucas Almeida', phone: '(11) 95555-4444', lastVisit: '22/04/2026', totalSpent: 320.00, loyaltyBadge: 'Recorrente' },
  { id: '5', name: 'Thiago Souza', phone: '(11) 94444-3333', lastVisit: '24/04/2026', totalSpent: 1500.00, loyaltyBadge: 'VIP' },
];

export const barbers: Barber[] = [
  { 
    id: '1', 
    name: 'Luiz Silva', 
    avatar: 'https://i.pravatar.cc/150?u=luiz', 
    cutsToday: 8, 
    revenueGenerated: 1640.00, 
    commission: 820.00,
    commissionRate: 50,
    returnRate: 72,
    rating: 4.9 
  },
  { 
    id: '2', 
    name: 'André Souza', 
    avatar: 'https://i.pravatar.cc/150?u=andre', 
    cutsToday: 6, 
    revenueGenerated: 1220.00, 
    commission: 488.00,
    commissionRate: 40,
    returnRate: 65,
    rating: 4.8 
  },
  { 
    id: '3', 
    name: 'Felipe Costa', 
    avatar: 'https://i.pravatar.cc/150?u=felipe', 
    cutsToday: 4, 
    revenueGenerated: 880.00, 
    commission: 352.00,
    commissionRate: 40,
    returnRate: 58,
    rating: 4.7 
  },
];

export const services: Service[] = [
  { id: '1', name: 'Corte Social', price: 50.00, duration: '40 min', description: 'Corte clássico feito na tesoura ou máquina.', category: 'Cabelo' },
  { id: '2', name: 'Degradê', price: 60.00, duration: '50 min', description: 'Corte moderno com transição suave.', category: 'Cabelo' },
  { id: '3', name: 'Barba Terapia', price: 45.00, duration: '30 min', description: 'Barba feita com toalha quente e massagem.', category: 'Barba' },
  { id: '4', name: 'Corte + Barba', price: 85.00, duration: '1h 15min', description: 'O combo completo para o visual.', category: 'Combo' },
  { id: '5', name: 'Sobrancelha', price: 20.00, duration: '15 min', description: 'Design de sobrancelha masculina.', category: 'Estética' },
];

export const revenueData = [
  { name: '01 Abr', value: 850, previous: 720 },
  { name: '05 Abr', value: 1200, previous: 980 },
  { name: '10 Abr', value: 950, previous: 1100 },
  { name: '15 Abr', value: 1400, previous: 1250 },
  { name: '20 Abr', value: 1100, previous: 1050 },
  { name: '25 Abr', value: 1650, previous: 1400 },
  { name: '30 Abr', value: 1240, previous: 1150 },
];
