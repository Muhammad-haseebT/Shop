package com.example.shop.service;

import com.example.shop.model.Category;
import com.example.shop.model.product;
import com.example.shop.repository.categoryInterface;
import com.example.shop.repository.productInterface;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@Service
public class productService {

    @Autowired
    productInterface p;
    @Autowired
    CategoryService c;


    public List<product> getProduct() {

        return p.findAll();

    }
    public List<product> getProductByCategory(int id) {

        return p.findByCategoryCid(id);

    }


    public product add(product pd) {
        Category c1=c.getCategoryById(pd.getCategory().getCid());
        product p1=new product();
        p1.setCategory(c1);
        p1.setQty(pd.getQty());
        p1.setPrice(pd.getPrice());
        p1.setPname(pd.getPname());
        p1.setDescription(pd.getDescription());
        p1.setImageurl(pd.getImageurl());
        return p.save(p1);
    }

    public void deleteByid(int id) {
        p.deleteById(id);
    }

    public product update(product dto) {
        if(p.existsById(dto.getId())){
            product p1=p.findById(dto.getId()).get();
            p1.setCategory(dto.getCategory());
            p1.setQty(dto.getQty());
            p1.setPrice(dto.getPrice());
            p1.setPname(dto.getPname());
            p1.setImageurl(dto.getImageurl());
            p1.setDescription(dto.getDescription());
            return p.save(p1);
        }
        throw new RuntimeException("Product don't exist");

    }
}
