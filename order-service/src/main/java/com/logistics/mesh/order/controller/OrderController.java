package com.logistics.mesh.order.controller;

import com.logistics.mesh.order.event.OrderPlacedEvent;
import com.logistics.mesh.order.model.Order;
import com.logistics.mesh.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@Slf4j
public class OrderController {

    private final OrderRepository orderRepository;
    private final KafkaTemplate<String, OrderPlacedEvent> kafkaTemplate;

    @PostMapping
    public String placeOrder(@RequestBody Order order) {
        order.setOrderNumber(UUID.randomUUID().toString());
        order.setStatus("PLACED");
        orderRepository.save(order);

        OrderPlacedEvent event = OrderPlacedEvent.builder()
                .orderNumber(order.getOrderNumber())
                .productId(order.getProductId())
                .quantity(order.getQuantity())
                .build();

        log.info("Publishing OrderPlacedEvent for order: {}", order.getOrderNumber());
        kafkaTemplate.send("order-placed-topic", event);
        
        return "Order placed successfully! Order Number: " + order.getOrderNumber();
    }
}
