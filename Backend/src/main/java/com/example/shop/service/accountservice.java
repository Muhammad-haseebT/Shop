package com.example.shop.service;

import com.example.shop.model.account;
import com.example.shop.repository.accountinteraface;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class accountservice {

    @Autowired
    accountinteraface ai;
    public boolean login(account a) {
        return ai.existsByUsernameAndPassword(a.getUsername(),a.getPassword());
    }

    public account register(account a) {

        if(ai.existsByUsername(a.getUsername())){
            throw new RuntimeException("user already exist");
        }
        a.setRole("User");

        return ai.save(a);
    }

    public account findByUsernameAndPassword(String username, String password) {
        return ai.findByUsernameAndPassword(username, password);
    }

    public Object findByUsername(String username) {
        return ai.findByUsername(username);
    }
}
