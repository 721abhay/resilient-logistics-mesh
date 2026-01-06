package com.logistics.mesh.order.repository;

import com.logistics.mesh.order.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {
}
