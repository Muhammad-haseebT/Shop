package com.example.shop.repository;

import com.example.shop.model.account;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface accountinteraface extends JpaRepository<account,Integer> {
    public boolean existsByUsernameAndPassword(String username, String password);
    public account findByUsernameAndPassword(String username, String password);

    public account findByUsername(String username);

    boolean existsByUsername(String username);
}
