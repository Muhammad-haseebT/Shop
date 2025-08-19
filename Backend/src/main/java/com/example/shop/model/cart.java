package com.example.shop.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class cart {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    @Column(nullable = false)
    private String username;

    @ManyToOne
    @JoinColumn(name = "pid", nullable = false)
    private product p;
    private int quantity;

}
