package com.barberpro.api.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Barber {
    private String id;
    private String name;
    private String avatar;
    private int cutsToday;
    private double revenueGenerated;
    private double commission;
    private int commissionRate;
    private int returnRate;
    private double rating;
    private List<String> reviews;
    private List<Map<String, String>> expenses;
}
