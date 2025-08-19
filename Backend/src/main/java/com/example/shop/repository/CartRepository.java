package com.example.shop.repository;

import com.example.shop.model.cart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
@Repository
public interface CartRepository extends JpaRepository<cart,Integer> {


    Optional<cart> findByUsernameAndPId(String username, int id);
    List<cart> findByUsername(String username);

    void deleteByUsernameAndPId(String username, int productId);
}