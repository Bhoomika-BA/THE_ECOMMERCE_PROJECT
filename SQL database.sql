
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2),
    image VARCHAR(255),
    stock INT
);
INSERT INTO products (product_name, description, price, image, stock)
VALUES
('HP Laptop', 'Intel i5, 16GB RAM, 512GB SSD', 50000, 'laptop.jpg', 10),
('Samsung Mobile', '8GB RAM, 128GB Storage', 20000, 'mobile.jpg', 15),
('Boat Headphones', 'Wireless Bluetooth Headphones', 2000, 'headphone.jpg', 25),
('Smart Watch', 'Fitness Tracking Smart Watch', 5000, 'watch.jpg', 20);
INSERT INTO products
(product_name, description, price, image, stock)
VALUES
(
'Apple iPhone 15',
'128GB Storage',
75000,
'iphone.jpg',
5
);
SHOW DATABASES;
USE shopease;
SELECT * FROM products;
USE shopease;

CREATE TABLE cart (
    cart_id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    quantity INT DEFAULT 1,
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);
USE shopease;

CREATE TABLE orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10,2)
);
CREATE TABLE order_items (
    order_item_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT,
    price DECIMAL(10,2),

    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);
 INSERT INTO users (full_name, email, password)
VALUES ('123456', '123456@gmail.com', '123456');