-- Create Menu Categories for Coffee Shop
USE coffeeshopdb;

-- Insert menu categories
INSERT INTO menu_data (name, description, routerPath, categoryName, icon) VALUES
('Coffee', 'Premium coffee and espresso drinks', '/product?category=Coffee', 'Coffee', 'coffee'),
('Tea', 'Fine teas from around the world', '/product?category=Tea', 'Tea', 'tea'),
('Pastries', 'Fresh baked pastries and desserts', '/product?category=Pastries', 'Pastries', 'cake'),
('Accessories', 'Coffee and tea accessories', '/product?category=Accessories', 'Accessories', 'shopping-bag');

-- Note: The menu_data table stores the main categories
-- Products are linked to categories via the categoryName field in product_data

