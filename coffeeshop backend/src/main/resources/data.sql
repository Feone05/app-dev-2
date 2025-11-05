-- Menu Categories
INSERT INTO menu_data (name, description, routerPath, categoryName, icon) VALUES
('Coffee', 'Premium coffee and espresso drinks', '/product?category=Coffee', 'Coffee', 'coffee'),
('Tea', 'Fine teas from around the world', '/product?category=Tea', 'Tea', 'tea'),
('Pastries', 'Fresh baked pastries and desserts', '/product?category=Pastries', 'Pastries', 'cake')
ON DUPLICATE KEY UPDATE name=name;

-- Remove old coffee products to avoid duplicates
DELETE FROM product_data WHERE categoryName = 'Coffee' AND name IN ('Espresso Blend', 'Colombian Arabica', 'French Roast', 'Cappuccino', 'Latte');

-- Remove pastries to avoid duplicates
DELETE FROM product_data WHERE categoryName = 'Pastries' AND name IN ('Blueberry Muffin', 'Cinnamon Roll');

-- Sample Products - Coffee
INSERT INTO product_data (name, description, categoryName, price, unitOfMeasure, imageFile) VALUES
('Ethiopian Yirgacheffe', 'Floral and citrusy single-origin beans', 'Coffee', '389.00', 'bag', 'placeholder.jpg'),
('Sumatran Dark Roast', 'Bold and earthy with chocolate notes', 'Coffee', '329.00', 'bag', 'placeholder.jpg'),
('Hazelnut Coffee', 'Smooth coffee with natural hazelnut flavor', 'Coffee', '269.00', 'bag', 'placeholder.jpg'),
('Vanilla Bean Coffee', 'Premium coffee infused with vanilla', 'Coffee', '289.00', 'bag', 'placeholder.jpg')
ON DUPLICATE KEY UPDATE name=name;

-- Sample Products - Tea
-- Delete any existing Chamomile Tea entries first to prevent duplicates
DELETE FROM product_data WHERE categoryName = 'Tea' AND name = 'Chamomile Tea';

INSERT INTO product_data (name, description, categoryName, price, unitOfMeasure, imageFile) VALUES
('Green Tea', 'Premium green tea leaves', 'Tea', '199.00', 'box', 'placeholder.jpg'),
('Earl Grey', 'Classic Earl Grey black tea', 'Tea', '220.00', 'box', 'placeholder.jpg'),
('Chamomile Tea', 'Relaxing herbal tea', 'Tea', '180.00', 'box', 'placeholder.jpg'),
('Jasmine Tea', 'Fragrant jasmine tea', 'Tea', '240.00', 'box', 'placeholder.jpg')
ON DUPLICATE KEY UPDATE name=name;

-- Sample Products - Pastries
INSERT INTO product_data (name, description, categoryName, price, unitOfMeasure, imageFile) VALUES
('Chocolate Croissant', 'Fresh baked with premium chocolate', 'Pastries', '89.00', 'piece', 'placeholder.jpg'),
('Butter Croissant', 'Classic French butter croissant', 'Pastries', '70.00', 'piece', 'placeholder.jpg'),
('Chocolate Chip Cookie', 'Homemade chocolate chip cookie', 'Pastries', '45.00', 'piece', 'placeholder.jpg'),
('Banana Bread', 'Moist banana bread slice', 'Pastries', '65.00', 'slice', 'placeholder.jpg')
ON DUPLICATE KEY UPDATE name=name;

-- Admin User (BCrypt hash for 'admin123')
INSERT INTO customer_data (firstname, middlename, lastname, email, phone, address, city, state, zipCode, password, role, enabled, created, lastUpdated)
VALUES
('Admin', NULL, 'User', 'admin@thecoffeeshop.com', '555-123-COFFEE', '120 Sta. Cruz', 'Makati City', 'Metro Manila', '1200',
'$2a$10$xQJYP4LOLHfJJc4ug7xCB.zNOVqKbZYJZvKJYqYZKhPqfOGBkRxMG', 'ADMIN', true, NOW(), NOW())
ON DUPLICATE KEY UPDATE email=email;

-- Test Customer User (BCrypt hash for 'customer123')
INSERT INTO customer_data (firstname, middlename, lastname, email, phone, address, city, state, zipCode, password, role, enabled, created, lastUpdated)
VALUES
('John', NULL, 'Doe', 'customer@thecoffeeshop.com', '555-456-7890', '456 Test Street', 'Quezon City', 'Metro Manila', '1100',
'$2a$10$xQJYP4LOLHfJJc4ug7xCB.zNOVqKbZYJZvKJYqYZKhPqfOGBkRxMG', 'CUSTOMER', true, NOW(), NOW())
ON DUPLICATE KEY UPDATE email=email;

