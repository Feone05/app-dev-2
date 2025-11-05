-- Sample Coffee Shop Products
USE coffeeshopdb;

-- Insert sample coffee products
INSERT INTO product_data (name, description, categoryName, price, unitOfMeasure, imageFile) VALUES
('Espresso Blend', 'Rich and bold espresso beans', 'Coffee', '299.00', 'bag', 'espresso.jpg'),
('Colombian Arabica', 'Smooth Colombian coffee beans', 'Coffee', '349.00', 'bag', 'colombian.jpg'),
('French Roast', 'Dark roasted coffee beans', 'Coffee', '279.00', 'bag', 'french_roast.jpg'),
('Cappuccino', 'Classic cappuccino drink', 'Coffee', '120.00', 'cup', 'cappuccino.jpg'),
('Latte', 'Smooth and creamy latte', 'Coffee', '130.00', 'cup', 'latte.jpg');

-- Insert sample tea products
INSERT INTO product_data (name, description, categoryName, price, unitOfMeasure, imageFile) VALUES
('Green Tea', 'Premium green tea leaves', 'Tea', '199.00', 'box', 'green_tea.jpg'),
('Earl Grey', 'Classic Earl Grey tea', 'Tea', '220.00', 'box', 'earl_grey.jpg'),
('Chamomile Tea', 'Relaxing herbal tea', 'Tea', '180.00', 'box', 'chamomile.jpg'),
('Jasmine Tea', 'Fragrant jasmine tea', 'Tea', '240.00', 'box', 'jasmine.jpg');

-- Insert sample pastries
INSERT INTO product_data (name, description, categoryName, price, unitOfMeasure, imageFile) VALUES
('Chocolate Croissant', 'Fresh baked with premium chocolate', 'Pastries', '89.00', 'piece', 'croissant_chocolate.jpg'),
('Blueberry Muffin', 'Moist muffin with fresh blueberries', 'Pastries', '75.00', 'piece', 'blueberry_muffin.jpg'),
('Cinnamon Roll', 'Sweet cinnamon roll with icing', 'Pastries', '95.00', 'piece', 'cinnamon_roll.jpg'),
('Butter Croissant', 'Classic French butter croissant', 'Pastries', '70.00', 'piece', 'croissant_butter.jpg'),
('Chocolate Chip Cookie', 'Homemade chocolate chip cookie', 'Pastries', '45.00', 'piece', 'cookie.jpg'),
('Banana Bread', 'Moist banana bread slice', 'Pastries', '65.00', 'slice', 'banana_bread.jpg');

-- Insert sample accessories
INSERT INTO product_data (name, description, categoryName, price, unitOfMeasure, imageFile) VALUES
('Coffee Mug', 'Ceramic coffee mug', 'Accessories', '250.00', 'piece', 'mug.jpg'),
('Travel Tumbler', 'Insulated travel tumbler', 'Accessories', '450.00', 'piece', 'tumbler.jpg'),
('French Press', 'Glass French press coffee maker', 'Accessories', '899.00', 'piece', 'french_press.jpg'),
('Coffee Grinder', 'Manual coffee bean grinder', 'Accessories', '1200.00', 'piece', 'grinder.jpg'),
('Tea Infuser', 'Stainless steel tea infuser', 'Accessories', '180.00', 'piece', 'tea_infuser.jpg');

-- Note: Adjust the image file names to match your actual image files in the frontend assets folder
-- Note: Price is stored as VARCHAR in the database, so values are quoted as strings

