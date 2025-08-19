package com.example.shop.service;

import com.example.shop.model.cart;
import com.example.shop.model.product;
import com.example.shop.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class cartservice {

    @Autowired
    private CartRepository cartRepository;

    public cart addToCart(String username, product prod, int qty) {
        Optional<cart> existing = cartRepository.findByUsernameAndPId(username, prod.getId());

        if (existing.isPresent()) {
            cart cart = existing.get();
            cart.setQuantity(cart.getQuantity() + qty);

            return cartRepository.save(cart);
        } else {
            cart cart = new cart();
            cart.setUsername(username);
            cart.setP(prod);
            cart.setQuantity(qty);
            return cartRepository.save(cart);
        }
    }
    public List<cart> getcart(String username){
        return cartRepository.findByUsername(username);
    }
    @Transactional
    public void deleteByUsernameAndProductId(String username, int productId) {
        cartRepository.deleteByUsernameAndPId(username, productId);
    }


}
