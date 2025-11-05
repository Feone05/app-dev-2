# Coffee Shop Backend

Spring Boot backend application for The Coffee Shop e-commerce platform.

## Configuration

- **Package**: `com.remoquillo`
- **Port**: 8081
- **Database**: `coffeeshopdb` (MySQL)
- **Upload Directory**: `../upload-dir-coffeeshop`

## Technology Stack

- Spring Boot 3.5.6
- Spring Data JPA
- Spring Security with JWT
- MySQL Database
- Java 17

## Running the Application

1. Ensure MySQL is running
2. Update database credentials in `src/main/resources/application.yml` if needed
3. Run the application:
   ```bash
   ./mvnw spring-boot:run
   ```
   or on Windows:
   ```bash
   mvnw.cmd spring-boot:run
   ```

## API Endpoints

The API is available at `http://localhost:8081/api`

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - User login

### Products
- GET `/api/product` - Get all products
- GET `/api/product/{id}` - Get product by ID
- POST `/api/product` - Create product (Admin)
- PUT `/api/product/{id}` - Update product (Admin)
- DELETE `/api/product/{id}` - Delete product (Admin)

### Orders
- GET `/api/order` - Get all orders
- POST `/api/order` - Create order
- GET `/api/order/customer/{id}` - Get customer orders

### Menu
- GET `/api/menu` - Get all menu categories

## Database

The application will automatically create the database schema on startup using Hibernate DDL auto-update.

## JWT Configuration

JWT secret and expiration time can be configured in `application.yml`:
- Secret: Defined in `jwt.secret`
- Expiration: 24 hours (86400000 ms)

