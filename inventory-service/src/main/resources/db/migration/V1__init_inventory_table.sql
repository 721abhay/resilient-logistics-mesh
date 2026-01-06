CREATE TABLE inventory (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id VARCHAR(255) NOT NULL UNIQUE,
    stock_level INT NOT NULL
);

INSERT INTO inventory (product_id, stock_level) VALUES ('LAPTOP-PRO', 50);
INSERT INTO inventory (product_id, stock_level) VALUES ('SMARTPHONE-X', 100);
INSERT INTO inventory (product_id, stock_level) VALUES ('TABLET-Z', 30);
