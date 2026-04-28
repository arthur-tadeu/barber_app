package com.barberpro.api.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class BarberService {
    private String id;
    private String name;
    private double price;
    private String duration;
    private String description;
    private String category;
}
