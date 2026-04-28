package com.barberpro.api.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Appointment {
    private String id;
    private String time;
    private String client;
    private String barber;
    private String service;
    private double value;
    private String status;
}
