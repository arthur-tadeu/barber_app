package com.barberpro.api.controller;

import com.barberpro.api.model.Appointment;
import com.barberpro.api.model.Client;
import com.barberpro.api.model.BarberService;
import com.barberpro.api.model.Barber;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Permite acesso do frontend
public class DashboardController {

    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        return Map.of(
            "receitaHoje", "R$ 1.240,00",
            "agendamentosHoje", 18,
            "clientesNovos", 5,
            "taxaRetorno", "68%"
        );
    }

    @GetMapping("/appointments")
    public List<Appointment> getAppointments() {
        List<Appointment> list = new ArrayList<>();
        list.add(new Appointment("1", "09:00", "Gabriel Santos", "Luiz Silva", "Corte + Barba", 85.0, "Concluído"));
        list.add(new Appointment("2", "10:00", "Ricardo Oliveira", "André Souza", "Corte Social", 50.0, "Concluído"));
        list.add(new Appointment("3", "11:30", "Mateus Pereira", "Luiz Silva", "Degradê", 60.0, "Confirmado"));
        list.add(new Appointment("4", "13:00", "Lucas Almeida", "Felipe Costa", "Barba Terapia", 45.0, "Confirmado"));
        return list;
    }

    @GetMapping("/clients")
    public List<Client> getClients() {
        return List.of(
            new Client("1", "Gabriel Santos", "(11) 98888-7777", "10/04/2026", 1250.0, "VIP"),
            new Client("2", "Ricardo Oliveira", "(11) 97777-6666", "15/04/2026", 450.0, "Recorrente")
        );
    }

    @GetMapping("/services")
    public List<BarberService> getServices() {
        return List.of(
            new BarberService("1", "Corte Social", 50.0, "40 min", "Corte clássico feito na tesoura ou máquina.", "Cabelo"),
            new BarberService("2", "Degradê", 60.0, "50 min", "Corte moderno com transição suave.", "Cabelo")
        );
    }

    @GetMapping("/barbers")
    public List<Barber> getBarbers() {
        return List.of(
            new Barber("1", "Pedro Henrique", "https://images.unsplash.com/photo-1503467913725-8484b65b0715?w=400&h=400&fit=crop", 10, 2100.0, 1050.0, 50, 85, 4.9, 
                List.of("O melhor da região!", "Corte impecável"), 
                List.of(Map.of("item", "Lâminas (5un)", "valor", "R$ 25,00"), Map.of("item", "Capa Nova", "valor", "R$ 80,00"))),
            new Barber("2", "Luiz Silva", "https://i.pravatar.cc/150?u=luiz", 8, 1640.0, 820.0, 50, 72, 4.9, 
                List.of("Excelente corte!", "Muito atencioso"), 
                List.of(Map.of("item", "Manutenção Máquina", "valor", "R$ 120,00"))),
            new Barber("3", "André Souza", "https://i.pravatar.cc/150?u=andre", 6, 1220.0, 488.0, 40, 65, 4.8, 
                List.of("Profissional de primeira"), 
                List.of(Map.of("item", "Shampoo", "valor", "R$ 45,00")))
        );
    }
}
