package com.example.shop.model;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.mapping.UniqueKey;

@Entity
@Data
public class account {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    @Column(unique = true)
    private String username;
    private String password;
    private String role;

}
