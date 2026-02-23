# NexCart Shopping App - Specification

## System Overview
NexCart is a full-stack e-commerce shopping application. It allows users to browse products, view categories (e.g., Electronics), add items to a shopping cart, and manage their authentication state (Sign In / Sign Up).

## User Stories
- As a visitor, I want to sign up or log in to my account.
- As a user, I want to view a home page with featured products.
- As a user, I want to browse products by category (e.g., Electronics).
- As a user, I want to add products to my shopping cart.
- As a user, I want to view my shopping cart and proceed to checkout.

## Data Model (Conceptual)

### User
- `id`: string (UUID)
- `name`: string
- `email`: string
- `password`: string (hashed)

### Product
- `id`: string (UUID)
- `name`: string
- `description`: string
- `price`: number
- `category`: string
- `imageUrl`: string
- `rating`: number

### CartItem
- `productId`: string
- `quantity`: number

### Cart
- `userId`: string
- `items`: CartItem[]

## API Interface (Conceptual)
- `POST /api/auth/register` - Create a new user
- `POST /api/auth/login` - Authenticate a user
- `GET /api/auth/me` - Get current user profile
- `GET /api/products` - Get all products (supports filtering by category)
- `GET /api/products/:id` - Get product details
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:productId` - Update item quantity
- `DELETE /api/cart/:productId` - Remove item from cart

## Tech Stack
- **Frontend**: React.js with TypeScript and Vite
- **Styling**: Tailwind CSS
- **Backend / API**: Node.js with Express
- **Database**: lowdb (JSON file-based database)
- **Design Components**: Sourced from `stitch_nexcart_shopping_cart` (Home Page, Electronics Category, Shopping Cart, Sign In, Sign Up).
