package com.example.shop.repository;

import com.example.shop.model.Category;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Repository;

@Component
@Repository
public interface categoryInterface extends JpaRepository<Category,Integer> {

}
