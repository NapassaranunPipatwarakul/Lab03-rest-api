# Thunder Client API Documentation

## Collection: Lab P03 - Computer Store API

**Base URL:** `http://localhost:3000`

### Folder: Negative Test Cases

### POST /products
- **Name**: 1

**Request Body** (json):

```json
{"name": "GPU", "price": -100, "stock": 5, "categoryId": 1}
```

---

### POST /products
- **Name**: 2

**Request Body** (json):

```json
{"name": "", "price": 1500, "stock": 5, "categoryId": 1}
```

---

### GET /products/9999
- **Name**: 3


---

### PATCH /products/4/stock
- **Name**: 4

**Request Body** (json):

```json
{"quantity":-999}
```

---

### POST /products
- **Name**: 5

**Request Body** (json):

```json
{"name": "Mouse", "price": 800, "stock": 5, "categoryId": 1, "isAdmin": true}
```

---

### Folder: Postive Test Cases

### POST /categories
- **Name**: 1

**Request Body** (json):

```json
{"name":"Storage", "description":"อุปกรณ์เก็บข้อมูล"}
```

---

### POST /products
- **Name**: 2

**Request Body** (json):

```json
{"name":"NVMe SSD 2 TB", "price":8400, "stock":10, "categoryId":3}
```

---

### GET /products
- **Name**: 3


---

### PATCH /products/5
- **Name**: 4

**Request Body** (json):

```json
{"price":9440}
```

---

### PATCH /products/5/stock
- **Name**: 5ก

**Request Body** (json):

```json
{"quantity":5}
```

---

### PATCH /products/5/stock
- **Name**: 5ข

**Request Body** (json):

```json
{"quantity":-3}
```

---

### GET /categories/summary
- **Name**: 6


---

### DELETE /products/5
- **Name**: 7


---

