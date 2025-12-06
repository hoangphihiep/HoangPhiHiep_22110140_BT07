# Hướng dẫn Publish Thư viện lên NPM

## 📦 Chuẩn bị

### 1. Tạo tài khoản NPM

1. Truy cập: https://www.npmjs.com/signup
2. Điền thông tin:
   - Username (tên package sẽ là @username/package-name)
   - Email
   - Password
3. Xác nhận email

### 2. Cài đặt NPM CLI (đã có sẵn với Node.js)

Kiểm tra version:
```bash
npm --version
```

---

## 🚀 Các bước Publish

### Bước 1: Login vào NPM

```bash
npm login
```

Nhập:
- Username
- Password
- Email
- OTP (nếu bật 2FA)

Kiểm tra đã login:
```bash
npm whoami
```

### Bước 2: Chuẩn bị package

```bash
cd c:\Users\phihi_6b0xaz1\Desktop\nganh_IT_lap_trinh\CNPMM\baitap07\backend\cart-ui-library
```

### Bước 3: Cập nhật package.json

**Quan trọng:** Đổi tên package thành tên unique của bạn:

```json
{
  "name": "@phihiep/cart-ui-library",  // Đổi @phihiep thành @your-username
  "version": "1.0.0",
  "description": "A reusable shopping cart UI library with base components",
  ...
}
```

Hoặc dùng tên không có scope (không cần @ prefix):
```json
{
  "name": "my-awesome-cart-ui",  // Tên unique không trùng với package khác
  ...
}
```

### Bước 4: Build thư viện

```bash
npm run build
```

Kiểm tra thư mục `dist/` đã có các file:
- `cart-ui-library.es.js`
- `cart-ui-library.umd.js`
- `cart-ui-library.css`

### Bước 5: Test local trước khi publish

```bash
npm pack
```

Lệnh này tạo file `.tgz` - đây là file sẽ được upload lên npm.

Test install local:
```bash
npm install ./phihiep-cart-ui-library-1.0.0.tgz
```

### Bước 6: Publish lên NPM

**Scoped package (với @):**
```bash
npm publish --access public
```

**Non-scoped package:**
```bash
npm publish
```

Nếu thành công, bạn sẽ thấy:
```
+ @phihiep/cart-ui-library@1.0.0
```

### Bước 7: Kiểm tra package

Truy cập: `https://www.npmjs.com/package/@phihiep/cart-ui-library`

---

## 📝 Update package (phiên bản mới)

### Bước 1: Update version

```bash
# Tăng patch version (1.0.0 -> 1.0.1)
npm version patch

# Tăng minor version (1.0.0 -> 1.1.0)
npm version minor

# Tăng major version (1.0.0 -> 2.0.0)
npm version major
```

### Bước 2: Build lại

```bash
npm run build
```

### Bước 3: Publish version mới

```bash
npm publish
```

---

## 🎯 Sử dụng package đã publish

### Install từ NPM

```bash
npm install @phihiep/cart-ui-library
```

### Sử dụng trong project

```jsx
import { CartList, Button, Input } from '@phihiep/cart-ui-library';
import '@phihiep/cart-ui-library/dist/cart-ui-library.css';

function App() {
  return (
    <div>
      <Button variant="primary">Click me</Button>
      <CartList items={cartItems} />
    </div>
  );
}
```

---

## ⚠️ Lưu ý quan trọng

### 1. Package name phải unique

Kiểm tra tên package đã tồn tại chưa:
```bash
npm search @phihiep/cart-ui-library
```

Hoặc truy cập: https://www.npmjs.com/package/@phihiep/cart-ui-library

### 2. Version không thể reuse

Mỗi version chỉ publish được 1 lần. Nếu muốn update, phải tăng version.

### 3. Không thể unpublish sau 24h

Sau 24h, bạn chỉ có thể deprecate package, không thể xóa.

```bash
# Deprecate package
npm deprecate @phihiep/cart-ui-library "Package is no longer maintained"
```

### 4. README.md sẽ hiển thị trên NPM

File `README.md` sẽ tự động hiển thị trên trang package.

---

## 🔒 Best Practices

### 1. Sử dụng .npmignore

Tránh publish các file không cần thiết:

```
node_modules
src
.git
.gitignore
.env
*.log
vite.config.js
```

### 2. Kiểm tra files sẽ được publish

```bash
npm pack --dry-run
```

### 3. Test kỹ trước khi publish

```bash
# Build
npm run build

# Test local
npm link

# Trong project khác
npm link @phihiep/cart-ui-library
```

### 4. Semantic Versioning

- **MAJOR** (1.0.0 -> 2.0.0): Breaking changes
- **MINOR** (1.0.0 -> 1.1.0): New features, backward compatible
- **PATCH** (1.0.0 -> 1.0.1): Bug fixes

### 5. Git tags

```bash
git tag v1.0.0
git push origin v1.0.0
```

---

## 🐛 Troubleshooting

### Error: "You do not have permission to publish"

```bash
npm login
npm publish --access public
```

### Error: "Package name too similar to existing package"

Đổi tên package trong `package.json`

### Error: "Version already exists"

```bash
npm version patch
npm publish
```

### Error: "Missing required field"

Kiểm tra `package.json` có đủ các field:
- name
- version
- description
- main
- author
- license

---

## 📊 NPM Statistics

Sau khi publish, bạn có thể xem:
- Downloads per week
- Dependents
- Versions history

Tại: https://www.npmjs.com/package/@phihiep/cart-ui-library

---

## 🎉 Hoàn thành!

Package của bạn đã có trên NPM và có thể được install bởi bất kỳ ai:

```bash
npm install @phihiep/cart-ui-library
```

Chia sẻ link package với team hoặc community:
```
https://www.npmjs.com/package/@phihiep/cart-ui-library
```
