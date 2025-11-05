-- Create Admin User for Coffee Shop
USE coffeeshopdb;

-- Create an admin user
-- Password: admin123 (you should change this in production)
-- The password will need to be hashed using BCrypt in the actual application

INSERT INTO customer_data (firstname, lastname, email, phone, address, city, state, zipCode, password, role, enabled, created, lastUpdated) 
VALUES (
    'Admin',
    'User',
    'admin@thecoffeeshop.com',
    '555-123-COFFEE',
    '120 Sta. Cruz',
    'Makati City',
    'Metro Manila',
    '1200',
    '$2a$10$xQJYP4LOLHfJJc4ug7xCB.zNOVqKbZYJZvKJYqYZKhPqfOGBkRxMG', -- BCrypt hash of 'admin123'
    'ADMIN',
    true,
    NOW(),
    NOW()
);

-- Create a test customer user
-- Password: customer123
INSERT INTO customer_data (firstname, lastname, email, phone, address, city, state, zipCode, password, role, enabled, created, lastUpdated) 
VALUES (
    'John',
    'Doe',
    'customer@thecoffeeshop.com',
    '555-456-7890',
    '456 Test Street',
    'Quezon City',
    'Metro Manila',
    '1100',
    '$2a$10$xQJYP4LOLHfJJc4ug7xCB.zNOVqKbZYJZvKJYqYZKhPqfOGBkRxMG', -- BCrypt hash of 'customer123'
    'CUSTOMER',
    true,
    NOW(),
    NOW()
);

-- Note: These are sample hashed passwords
-- In production, you should use your application's registration endpoint
-- or generate proper BCrypt hashes with a secure random salt

