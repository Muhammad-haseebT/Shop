package com.example.shop.service;

import com.example.shop.model.Category;
import com.example.shop.repository.categoryInterface;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CategoryService {
    @Autowired
    categoryInterface c;

    public List<Category> getCategory() {
        return c.findAll();
    }
    public Category getCategoryById(int id) {
        return c.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
    }
    public Category saveCategory(Category c1) {
        return c.save(c1);
    }



    public Category updateCategory(int id, String name) {
        Optional<Category> ca=c.findById(id);
        if (ca.isPresent()) {
            Category category = ca.get();
            category.setName(name);
            return c.save(category);
        } else {
            throw new RuntimeException("Category not found with id: " + id);
        }
    }
}
