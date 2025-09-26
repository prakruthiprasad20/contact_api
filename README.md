

# 📇 Contact API

A simple **Contact Management API** built with **Node.js, Express, MongoDB, JWT Authentication, and Mongoose**.  
Users can register, log in, and manage their contacts securely.



## 🚀 Features
- User Registration & Login with JWT Authentication
- Create, Read, Update, Delete (CRUD) Contacts
- Fetch User-Specific Contacts
- Secure routes with Middleware
- Password hashing with Bcrypt



## ⚡ Tech Stack

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Bcrypt](https://img.shields.io/badge/Bcrypt-003B57?style=for-the-badge&logo=key&logoColor=white)



## 📌 API Routes

### 🔑 User Routes
- `POST /api/user/register` → Register new user  
- `POST /api/user/login` → User login  

### 📇 Contact Routes
- `POST /api/contact/new` → Create new contact **(Auth required)**  
- `GET /api/contact/` → Get all contacts  
- `GET /api/contact/:id` → Get contact by ID  
- `PUT /api/contact/:id` → Update contact **(Auth required)**  
- `DELETE /api/contact/:id` → Delete contact **(Auth required)**  
- `GET /api/contact/userid/:id` → Get user-specific contacts  


## 🧪 Postman Examples

### Register User
```json
POST /api/user/register
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "mypassword"
}
````

### Login User

```json
POST /api/user/login
{
  "email": "alice@example.com",
  "password": "mypassword"
}
```

### Create Contact (Auth required)

```json
POST /api/contact/new
Headers: { "Auth": "your_jwt_token" }
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "type": "Friend"
}
```



## ⚙️ Setup Instructions

1. **Clone the repo**

```bash
git clone https://github.com/prakruthiprasad20/contact_api.git
cd contact_api
```

2. **Install dependencies**

```bash
npm install
```

3. **Create a `.env` file in the root**

```env
PORT=your_port_number
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

4. **Start the server**

```bash
npm run dev
```
