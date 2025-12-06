# 🛒 Shopping Cart Project

> Full-stack shopping cart application with GraphQL API and reusable UI library

[![NPM](https://img.shields.io/badge/npm-ready-brightgreen)](https://www.npmjs.com/)
[![GraphQL](https://img.shields.io/badge/GraphQL-E10098?logo=graphql&logoColor=white)](https://graphql.org/)
[![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)

---

## 🎯 Tính năng

### Backend GraphQL API
- ✅ Xem giỏ hàng
- ✅ Thêm sản phẩm vào giỏ hàng
- ✅ Sửa số lượng sản phẩm
- ✅ Xóa sản phẩm khỏi giỏ hàng
- ✅ Chọn 1 hoặc nhiều sản phẩm để thanh toán
- ✅ Tính tổng tiền tự động

### UI Library (NPM Package)
- ✅ **Base Components:** Button, Input, Card, Modal
- ✅ **Cart Components:** CartItem, CartSummary, CartList
- ✅ Responsive design
- ✅ No external dependencies
- ✅ Ready to publish npm

---

## 🚀 Quick Start

### Yêu cầu
- Node.js 18+
- MongoDB
- npm hoặc yarn

### 1. Clone project

```bash
git clone <your-repo-url>
cd baitap07
```

### 2. Start MongoDB

```bash
# Option 1: Local MongoDB
mongod

# Option 2: Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

### 3. Start Backend

```bash
cd backend
npm install
npm run dev
```

Backend: http://localhost:8080  
GraphQL Playground: http://localhost:8080/graphql

### 4. Start Frontend

```bash
cd frontend/frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

---

## 📦 UI Library

### Build thư viện

```bash
cd backend/cart-ui-library
npm install
npm run build
```

### Publish lên NPM

```bash
npm login
npm publish --access public
```

### Install từ NPM

```bash
npm install @phihiep/cart-ui-library
```

### Sử dụng

```jsx
import { CartList, Button } from '@phihiep/cart-ui-library';
import '@phihiep/cart-ui-library/dist/cart-ui-library.css';

function App() {
  return (
    <CartList
      items={cartItems}
      onUpdateQuantity={handleUpdate}
      onRemoveItem={handleRemove}
      onCheckout={handleCheckout}
    />
  );
}
```

---

## 🏗️ Cấu trúc Project

```
baitap07/
├── backend/                    # Backend GraphQL API
│   ├── src/
│   │   ├── server.js          # Apollo Server
│   │   ├── models/            # MongoDB models
│   │   ├── graphql/           # Schema & Resolvers
│   │   └── config/            # Database config
│   └── cart-ui-library/       # UI Library (NPM package)
│       ├── src/
│       │   ├── components/    # React components
│       │   └── index.js       # Export all
│       └── dist/              # Built files
│
└── frontend/frontend/          # Frontend demo app
    └── src/
        ├── config/            # Apollo Client
        ├── graphql/           # Queries & Mutations
        └── pages/             # React pages
```

---

## 🧪 Testing

### GraphQL Playground

1. Mở: http://localhost:8080/graphql

2. Tạo sản phẩm test:
```graphql
mutation {
  createProduct(
    name: "iPhone 15 Pro"
    price: 999.99
    stock: 50
  ) {
    id
    name
  }
}
```

3. Thêm vào giỏ:
```graphql
mutation {
  addToCart(input: {
    userId: "user123"
    productId: "PRODUCT_ID"
    quantity: 2
  }) {
    id
    totalAmount
  }
}
```

4. Xem giỏ hàng:
```graphql
query {
  getCart(userId: "user123") {
    items {
      product { name }
      quantity
    }
    totalAmount
  }
}
```

**Chi tiết:** Xem `GRAPHQL_TEST_QUERIES.md`

---

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Hướng dẫn nhanh
- **[PROJECT_GUIDE.md](./PROJECT_GUIDE.md)** - Hướng dẫn chi tiết
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Tóm tắt project
- **[GRAPHQL_TEST_QUERIES.md](./backend/GRAPHQL_TEST_QUERIES.md)** - Test queries
- **[NPM_PUBLISH_GUIDE.md](./backend/cart-ui-library/NPM_PUBLISH_GUIDE.md)** - Publish npm

---

## 🛠️ Tech Stack

### Backend
- **Apollo Server** - GraphQL server
- **Express 5** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM

### UI Library
- **React 19** - UI framework
- **Vite** - Build tool
- **CSS Modules** - Styling

### Frontend
- **React 19** - UI framework
- **Apollo Client** - GraphQL client
- **Vite** - Build tool

---

## 📊 GraphQL API

### Queries
- `getCart(userId: String!)` - Get user's cart
- `getProducts` - Get all products
- `getProduct(id: ID!)` - Get single product

### Mutations
- `addToCart(input: AddToCartInput!)` - Add product to cart
- `updateCartItem(input: UpdateCartItemInput!)` - Update quantity/selection
- `removeFromCart(input: RemoveFromCartInput!)` - Remove item
- `selectItems(input: SelectItemsInput!)` - Select items for checkout
- `clearCart(userId: String!)` - Clear entire cart

---

## 🎨 UI Components

### Base Components
```jsx
<Button variant="primary" size="medium">Click</Button>
<Input placeholder="Enter text..." />
<Card title="Title">Content</Card>
<Modal visible={true} title="Modal">Content</Modal>
```

### Cart Components
```jsx
<CartItem 
  item={item}
  onQuantityChange={handler}
  onRemove={handler}
/>

<CartSummary 
  totalAmount={100}
  selectedTotal={50}
  onCheckout={handler}
/>

<CartList 
  items={items}
  onUpdateQuantity={handler}
  onRemoveItem={handler}
  onCheckout={handler}
/>
```

---

## 🔐 Environment Variables

**Backend (.env):**
```env
PORT=8080
MONGO_DB_URL=mongodb://localhost:27017/shopping_cart
JWT_SECRET=your_secret_key
NODE_ENV=development
```

---

## 📈 Roadmap

- [x] Backend GraphQL API
- [x] Cart UI Library
- [x] Frontend Integration
- [x] Documentation
- [ ] Authentication
- [ ] Payment Integration
- [ ] Order Management
- [ ] Admin Dashboard
- [ ] Unit Tests
- [ ] E2E Tests
- [ ] CI/CD
- [ ] Deploy to Production

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

MIT © Hoàng Phi Hiệp

---

## 🙏 Acknowledgments

- [Apollo GraphQL](https://www.apollographql.com/)
- [React](https://reactjs.org/)
- [MongoDB](https://www.mongodb.com/)
- [Vite](https://vitejs.dev/)

---

## 📞 Contact

- **Author:** Hoàng Phi Hiệp
- **GitHub:** (add your GitHub URL)
- **NPM:** [@phihiep/cart-ui-library](https://www.npmjs.com/package/@phihiep/cart-ui-library)

---

<div align="center">

**[⬆ Back to Top](#-shopping-cart-project)**

Made with ❤️ by Hoàng Phi Hiệp

</div>
