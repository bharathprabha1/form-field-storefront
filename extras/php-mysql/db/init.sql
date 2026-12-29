CREATE TABLE products (
 id VARCHAR(24) PRIMARY KEY,
 name VARCHAR(120) NOT NULL,
 category VARCHAR(40) NOT NULL,
 price DECIMAL(8,2) NOT NULL CHECK (price > 0),
 detail VARCHAR(120) NOT NULL
);
INSERT INTO products VALUES
('tee','The Everyday Tee','Apparel',28.00,'Natural / Cotton'),
('tote','The Field Tote','Accessories',38.00,'Olive / Canvas'),
('cap','The Weekend Cap','Accessories',24.00,'Black / Cotton twill'),
('sneaker','The Day Sneaker','Footwear',79.00,'Sand / Suede');
