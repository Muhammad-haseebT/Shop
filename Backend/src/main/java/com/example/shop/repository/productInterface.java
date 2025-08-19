package com.example.shop.repository;

import com.example.shop.model.product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Repository;

import java.util.List;

@Component
@Repository
public interface productInterface extends JpaRepository<product,Integer> {
    List<product> findByCategoryCid(int cid);

}
