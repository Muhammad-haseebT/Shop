package com.example.shop.model;

import io.micrometer.common.lang.NonNull;
import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.Cascade;
import org.hibernate.annotations.CascadeType;

@Entity
@Data
public class product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String pname;
    private int qty;
    private int price;
    private String description;
    private String imageurl;
    @ManyToOne
    @JoinColumn(name = "category_id",nullable = false)
    private Category category;

}
