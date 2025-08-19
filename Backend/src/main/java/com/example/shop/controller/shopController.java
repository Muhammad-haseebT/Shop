package com.example.shop.controller;


import com.example.shop.config.JwtUtil;
import com.example.shop.model.Category;
import com.example.shop.model.account;
import com.example.shop.model.cart;
import com.example.shop.model.product;
import com.example.shop.service.CategoryService;
import com.example.shop.service.accountservice;
import com.example.shop.service.cartservice;
import com.example.shop.service.productService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api")
public class shopController {

    @Autowired
    CategoryService c;
    @Autowired
    productService p;
    @Autowired
    accountservice as;
    @Autowired
    cartservice cs;
    @Autowired
    private JwtUtil jwtUtil;


    @GetMapping("/product")
    public List<product> getProduct(){
        return p.getProduct();

    }@PostMapping("/product")
    public product addProduct(@RequestBody product dto) {
        return p.add(dto);

    }
    @PutMapping("/product")
    public product UpdateProduct(@RequestBody product dto) {
        return p.update(dto);

    }

    @DeleteMapping("/product/{id}")
    public void deleteProduct(@PathVariable int id){
        p.deleteByid(id);

    }

    @GetMapping("/category")
    public  List<Category> getCategory(){
        return c.getCategory();
    }

    @PutMapping("/category/{id}")
    public Category updateCategory(@PathVariable int id, @RequestBody Category category) {
        return c.updateCategory(id, category.getName());
    }



    @CrossOrigin
    @GetMapping("/product/category/{id}")
    public List<product> getProduct(@PathVariable int id){
        return p.getProductByCategory(id);

    }




    @PostMapping("/category")
    public Category addCategory(@RequestBody Category category) {
        return c.saveCategory(category);

    }




    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody account request) {
        account account = as.findByUsernameAndPassword(request.getUsername(), request.getPassword());

        if (account != null) {
            // Token generate karo
            String token = jwtUtil.generateToken(account.getUsername(), account.getRole());
         return ResponseEntity.ok(Map.of(
                    "token", token,
                    "role", account.getRole()
            ));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
    }
    @GetMapping("/check-token")
    public ResponseEntity<?> checkToken(@RequestHeader("Authorization") String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            try {
                String username = jwtUtil.extractUsername(token);
                if (jwtUtil.validateToken(token, username)) {
                    return ResponseEntity.ok("Token valid");
                } else {
                    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Token expired");
                }
            } catch (Exception e) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid token");
            }
        }
        return ResponseEntity.badRequest().body("Authorization header missing");
    }


    @PostMapping("/register")
    public account register(@RequestBody account a){
        return as.register(a);
    }

    @PostMapping("/cart")
    public cart addtocart(@RequestBody cart c){
        return cs.addToCart(c.getUsername(),c.getP(),c.getQuantity());
    }

    @GetMapping("/cart/{username}")
    public List<cart> getcart(@PathVariable String username){
        return cs.getcart(username);
    }

    @DeleteMapping("/cart/{username}/{productId}")
    public ResponseEntity<String> deleteFromCart(@PathVariable String username, @PathVariable int productId) {
        cs.deleteByUsernameAndProductId(username, productId);
        return ResponseEntity.ok("Product removed from cart");
    }



}
