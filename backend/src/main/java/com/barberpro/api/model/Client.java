package com.barberpro.api.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Client {
    private String id;
    private String name;
    private String phone;
    private String lastVisit;
    private double totalSpent;
    private String loyaltyBadge;
}
