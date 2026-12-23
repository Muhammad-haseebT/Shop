# Shop

A full-stack e-commerce shop project with two parts:

- `Backend/` - Spring Boot REST API with Spring Security, JWT login, JPA and SQL Server.
- `Frontend/` - React and Vite storefront with a customer shop and an admin dashboard.

Users can register, sign in, browse products by category, search and sort products, view product details and manage a cart. Admin users can add, edit and delete products and categories.

---

## Features

**Accounts**

- Register a new account. New accounts get the `User` role.
- Sign in with username and password. The API returns a JWT token and the user role.
- Token check endpoint validates a bearer token.
- Spring Security protects the API. It uses a stateless session and a JWT authentication filter.

**Shop (User and Admin)**

- Product list with image, name, price and stock quantity.
- Search by product name.
- Filter by category.
- Sort by price, ascending or descending.
- Product detail page with description and "Add to Cart".
- Add products to the cart. Adding the same product again increases its quantity.
- Cart page with quantity controls, remove item, line totals and cart total.

**Admin**

- Dashboard page with cards for products, categories, orders and users.
- Manage Products: add, edit and delete products. Each product has a name, quantity, price, description, image URL and category.
- Manage Categories: add, edit and delete categories.

---

## Tech stack

### Backend

| Area | Choice |
|---|---|
| Language | Java 17 |
| Framework | Spring Boot 3.5.4 |
| Web | Spring Web (REST) |
| Data access | Spring Data JPA (Hibernate) |
| Database | Microsoft SQL Server (`mssql-jdbc`) |
| Security | Spring Security, JWT with JJWT 0.12.7 |
| Other | Lombok |

### Frontend

| Area | Choice |
|---|---|
| UI library | React 19 |
| Routing | React Router DOM 7 |
| HTTP client | Axios |
| Styling | Bootstrap 5 and Bootstrap Icons |
| Build tool | Vite 7 |
| Linting | ESLint 9 |

The frontend calls the backend at `http://localhost:8080` and stores the token, role and username in `localStorage`.

---

## Project layout

```
Shop
├─ Backend/
│  ├─ pom.xml
│  └─ src/main/
│     ├─ java/com/example/shop/
│     │  ├─ ShopApplication.java      Entry point
│     │  ├─ webConfig.java            CORS for http://localhost:5173
│     │  ├─ config/                   SecurityConfig, JwtUtil, JwtAuthenticationFilter
│     │  ├─ controller/               shopController (all REST endpoints)
│     │  ├─ model/                    account, product, Category, cart
│     │  ├─ repository/               Spring Data JPA repositories
│     │  └─ service/                  account, product, category and cart services
│     └─ resources/application.properties
└─ Frontend/
   ├─ package.json
   ├─ vite.config.js
   └─ src/
      ├─ App.jsx                      Routes
      ├─ login.jsx / register.jsx     Auth pages
      ├─ productcard.jsx              Product list, search, filter, sort
      ├─ filterControls.jsx           Search, category and sort controls
      ├─ ProductDetail.jsx            Product detail page
      ├─ cart.jsx                     Cart page
      ├─ admin.jsx / AdminNav.jsx     Admin dashboard
      ├─ manageproducts.jsx           Product CRUD
      ├─ ManageCategories.jsx         Category CRUD
      ├─ ProtectedRoute.jsx           Token check wrapper
      └─ adminroute.jsx               Admin role guard
```

---

## API endpoints

All endpoints have the `/api` prefix.

| Method | Path | Use |
|---|---|---|
| POST | `/api/register` | Register a user |
| POST | `/api/login` | Sign in and get a token and role |
| GET | `/api/check-token` | Validate the bearer token |
| GET | `/api/product` | List all products |
| POST | `/api/product` | Add a product (Admin) |
| PUT | `/api/product` | Update a product (Admin) |
| DELETE | `/api/product/{id}` | Delete a product (Admin) |
| GET | `/api/product/category/{id}` | List products in a category |
| GET | `/api/category` | List all categories |
| POST | `/api/category` | Add a category (Admin) |
| PUT | `/api/category/{id}` | Update a category (Admin) |
| POST | `/api/cart` | Add a product to the cart |
| GET | `/api/cart/{username}` | Get the cart of a user |
| DELETE | `/api/cart/{username}/{productId}` | Remove a product from the cart |

Note: there is no delete category endpoint in `shopController.java`.

Login and register are public. Products, categories and cart require the `Admin` or `User` role. Other `/api/**` requests require the `Admin` role.

---

## How to run

### Requirements

- Java Development Kit 17
- Node.js 20 or later and npm
- Microsoft SQL Server, reachable from your machine

### Backend

1. Open `Backend/src/main/resources/application.properties` and set your own SQL Server details.
   ```
   spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=YOUR_DATABASE;encrypt=true;trustServerCertificate=true
   spring.datasource.username=YOUR_USERNAME
   spring.datasource.password=YOUR_PASSWORD
   ```
   The file currently contains a hardcoded server name and password. Replace them with your own values and do not commit real credentials.
2. The database schema is managed by Hibernate (`spring.jpa.hibernate.ddl-auto=update`). Create an empty database in SQL Server first.
3. Start the API.
   ```
   cd Backend
   ./mvnw spring-boot:run
   ```
   On Windows, use `mvnw.cmd spring-boot:run`. The API runs on port 8080.
4. Create the first admin account directly in the `account` table (`username`, `password`, `role = 'Admin'`). Accounts created through `/api/register` always get the `User` role.

### Frontend

1. Install dependencies.
   ```
   cd Frontend
   npm install
   ```
2. Start the dev server.
   ```
   npm run dev
   ```
   Vite runs on port 5173, which matches the backend CORS setting. Open `http://localhost:5173`.
3. Build for production.
   ```
   npm run build
   ```

### Scripts

| Command | Use |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build production files into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

---

## Notes

- Passwords are stored as plain text. `SecurityConfig` uses `NoOpPasswordEncoder`, and login checks the username and password directly. Change this before any real use.
- The JWT signing key is hardcoded in `JwtUtil.java`. Move it to configuration and a secret store before deployment.
- The admin dashboard links to orders and users pages, but those routes and pages do not exist yet.
- The Manage Categories page has a delete button, but the backend has no delete category endpoint yet.
- The project has no checkout or order flow. The cart is the last step in the current UI.
