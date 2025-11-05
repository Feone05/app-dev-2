# Coffee Shop Frontend

Angular 20 frontend application for The Coffee Shop e-commerce platform.

## Configuration

- **Application Name**: coffeeshop-frontend
- **Port**: 4201
- **API Base URL**: http://localhost:8081/api

## Technology Stack

- Angular 20.3.0
- TypeScript 5.9.2
- RxJS 7.8.0
- Angular Router for navigation
- FormsModule for forms

## Features

- Browse coffee, tea, pastries, and accessories
- User authentication (login/register)
- Shopping cart functionality
- Order management
- Product search and filtering by category
- Responsive design

## Running the Application

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Navigate to `http://localhost:4201`

The application will automatically reload if you change any of the source files.

## Available Scripts

- `npm start` - Start dev server on port 4201
- `npm run build` - Build the project
- `npm test` - Run unit tests
- `npm run watch` - Build in watch mode

## Project Structure

- `src/app/components/` - UI components
  - `header/` - Navigation header
  - `footer/` - Page footer
  - `main-body/` - Home page
  - `product-category/` - Product listing
  - `cart/` - Shopping cart
  - `order/` - Order management
  - `login/` - User login
  - `register/` - User registration
  - `contact/` - Contact page
  - `customer/` - Customer service

- `src/app/service/` - Business logic services
  - `auth.service.ts` - Authentication
  - `product.service.ts` - Product management
  - `cart.service.ts` - Shopping cart
  - `order.service.ts` - Order management
  - `price-format.service.ts` - Price formatting

- `src/app/model/` - Data models
  - `product.ts` - Product model
  - `product-category.ts` - Category model

## API Connection

The frontend connects to the backend API running on port 8081. Ensure the backend is running before using the frontend.

## Environment Configuration

- Development: `src/environments/environment.ts`
- Production: `src/environments/environment.prod.ts`

Update the `apiBaseUrl` in these files if your backend runs on a different URL.

## Categories

The Coffee Shop offers products in the following categories:
- Coffee
- Tea
- Pastries
- Accessories

## Authentication

The application uses JWT-based authentication. Tokens are stored in localStorage and automatically included in API requests.

