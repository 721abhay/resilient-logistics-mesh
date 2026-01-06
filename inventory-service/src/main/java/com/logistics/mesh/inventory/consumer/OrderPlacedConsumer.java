package com.logistics.mesh.inventory.consumer;

import com.logistics.mesh.inventory.model.Inventory;
import com.logistics.mesh.inventory.repository.InventoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.DltHandler;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.annotation.RetryableTopic;
import org.springframework.kafka.retrytopic.TopicSuffixingStrategy;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.retry.annotation.Backoff;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderPlacedConsumer {

    private final InventoryRepository inventoryRepository;

    @RetryableTopic(
            attempts = "4",
            backoff = @Backoff(delay = 2000, multiplier = 2.0),
            topicSuffixingStrategy = TopicSuffixingStrategy.SUFFIX_WITH_INDEX_VALUE)
    @KafkaListener(topics = "order-placed-topic", groupId = "inventory-group")
    @Transactional
    public void handleOrderPlaced(@Payload Map<String, Object> event) {
        log.info("Received OrderPlacedEvent for Product ID: {}", event.get("productId"));
        
        String productId = (String) event.get("productId");
        Integer requestedQty = (Integer) event.get("quantity");

        Inventory inventory = inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new RuntimeException("Product not found in inventory: " + productId));

        if (inventory.getStockLevel() < requestedQty) {
            log.error("Insufficient stock for product: {}. Available: {}, Requested: {}", 
                      productId, inventory.getStockLevel(), requestedQty);
            throw new RuntimeException("Insufficient stock - trigger retry/DLT");
        }

        inventory.setStockLevel(inventory.getStockLevel() - requestedQty);
        inventoryRepository.save(inventory);
        log.info("Stock updated for product: {}. New Stock Level: {}", productId, inventory.getStockLevel());
    }

    @DltHandler
    public void handleDltPayment(@Payload Map<String, Object> event) {
        log.error("####### EVENT MOVED TO DLT #######");
        log.error("Failed event: {}", event);
        // Business logic here to alerts Ops team or handle compensation
    }
}
