package com.shrahistore.backend.controller;

import com.shrahistore.backend.model.Order;
import com.shrahistore.backend.model.Product;
import com.shrahistore.backend.repository.OrderRepository;
import com.shrahistore.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    @GetMapping
    public List<Order> getAllOrders() {
        // In a real app, only admins should see all orders
        return orderRepository.findAll();
    }

    @GetMapping("/user/{userId}")
    public List<Order> getOrdersByUser(@PathVariable String userId) {
        return orderRepository.findByUserId(userId);
    }

    @PostMapping
    public Order createOrder(@RequestBody Order order) {
        // Update stock logic (Simulating logic from mockData.ts)
        order.getItems().forEach(item -> {
            Product p = productRepository.findById(item.getProductId()).orElse(null);
            if (p != null) {
                p.setStock(p.getStock() - item.getQuantity());
                productRepository.save(p);
            }
        });
        return orderRepository.save(order);
    }

    @PutMapping("/{id}/status")
    public Order updateStatus(@PathVariable String id, @RequestBody String status) {
        Order order = orderRepository.findById(id).orElse(null);
        if (order != null) {
            order.setStatus(status);
            return orderRepository.save(order);
        }
        return null;
    }
}