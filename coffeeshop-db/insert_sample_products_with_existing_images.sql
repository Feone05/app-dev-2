-- Sample Coffee Shop Products (Using existing placeholder images)
USE coffeeshopdb;

-- Insert sample coffee products (using placeholder images temporarily)
INSERT INTO product_data (name, description, categoryName, price, unitOfMeasure, imageFile) VALUES
('Espresso Blend', 'Rich and bold espresso beans', 'Coffee', '299.00', 'bag', 'placeholder.jpg'),
('Colombian Arabica', 'Smooth Colombian coffee beans', 'Coffee', '349.00', 'bag', 'placeholder.jpg'),
('French Roast', 'Dark roasted coffee beans', 'Coffee', '279.00', 'bag', 'placeholder.jpg'),
('Cappuccino', 'Classic cappuccino drink', 'Coffee', '120.00', 'cup', 'placeholder.jpg'),
('Latte', 'Smooth and creamy latte', 'Coffee', '130.00', 'cup', 'placeholder.jpg');

-- Insert sample tea products
INSERT INTO product_data (name, description, categoryName, price, unitOfMeasure, imageFile) VALUES
('Green Tea', 'Premium green tea leaves', 'Tea', '199.00', 'box', 'placeholder.jpg'),
('Earl Grey', 'Classic Earl Grey tea', 'Tea', '220.00', 'box', 'placeholder.jpg'),
('Chamomile Tea', 'Relaxing herbal tea', 'Tea', '180.00', 'box', 'placeholder.jpg'),
('Jasmine Tea', 'Fragrant jasmine tea', 'Tea', '240.00', 'box', 'placeholder.jpg');

-- Insert sample pastries
INSERT INTO product_data (name, description, categoryName, price, unitOfMeasure, imageFile) VALUES
('Chocolate Croissant', 'Fresh baked with premium chocolate', 'Pastries', '89.00', 'piece', 'placeholder.jpg'),
('Blueberry Muffin', 'Moist muffin with fresh blueberries', 'Pastries', '75.00', 'piece', 'placeholder.jpg'),
('Cinnamon Roll', 'Sweet cinnamon roll with icing', 'Pastries', '95.00', 'piece', 'placeholder.jpg'),
('Butter Croissant', 'Classic French butter croissant', 'Pastries', '70.00', 'piece', 'placeholder.jpg'),
('Chocolate Chip Cookie', 'Homemade chocolate chip cookie', 'Pastries', '45.00', 'piece', 'placeholder.jpg'),
('Banana Bread', 'Moist banana bread slice', 'Pastries', '65.00', 'slice', 'placeholder.jpg');

-- Insert sample accessories
INSERT INTO product_data (name, description, categoryName, price, unitOfMeasure, imageFile) VALUES
('Coffee Mug', 'Ceramic coffee mug', 'Accessories', '250.00', 'piece', 'placeholder.jpg'),
('Travel Tumbler', 'Insulated travel tumbler', 'Accessories', '450.00', 'piece', 'placeholder.jpg'),
('French Press', 'Glass French press coffee maker', 'Accessories', '899.00', 'piece', 'placeholder.jpg'),
('Coffee Grinder', 'Manual coffee bean grinder', 'Accessories', '1200.00', 'piece', 'placeholder.jpg'),
('Tea Infuser', 'Stainless steel tea infuser', 'Accessories', '180.00', 'piece', 'placeholder.jpg');

-- NOTE: All products use placeholder.jpg temporarily
-- Replace with actual product images later by adding them to: coffeeshop frontend/src/assets/products/

