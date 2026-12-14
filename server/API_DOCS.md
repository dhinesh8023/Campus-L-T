# Campus Lost & Found 2.0 — REST API Documentation

Base URL: `http://localhost:5000/api`

## Authentication
All protected endpoints require:
`Authorization: Bearer <JWT_TOKEN>`

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register a new student account |
| `POST` | `/auth/login/student` | Public | Student login (`identifier` = regNo or email) |
| `POST` | `/auth/login/admin` | Public | Admin login (`identifier` = admin ID or email) |
| `POST` | `/auth/logout` | Auth | Logout (client discards JWT) |
| `GET` | `/lost-items` | Auth | List lost items (`?q=`, `?categoryId=`, `?status=`) |
| `POST` | `/lost-items` | Auth | Report a lost item |
| `GET` | `/found-items` | Auth | List found items |
| `POST` | `/found-items` | Auth | Report a found item |
| `DELETE` | `/lost-items/:id` | Owner/Admin | Delete an item |
| `GET` | `/claims` | Auth | List claims (Admin: all, Student: own) |
| `POST` | `/claims` | Student | Submit a claim with ownership proof |
| `PATCH` | `/claims/:id/review` | Admin | Approve or reject a pending claim |
| `GET` | `/categories` | Auth | List categories |
| `POST` | `/categories` | Admin | Create category |
| `GET` | `/locations` | Auth | List campus locations |
| `POST` | `/locations` | Admin | Create campus location |
| `GET` | `/notifications` | Auth | List user notifications |
| `PATCH` | `/notifications/read-all` | Auth | Mark all notifications as read |
| `GET` | `/admin/students` | Admin | List registered students |
| `PATCH` | `/admin/students/:id/toggle-status` | Admin | Suspend/Activate student |
| `GET` | `/analytics` | Admin | Recovery & breakdown analytics |

---

## Postman Testing Examples

### 1. Register Student
* **POST** `http://localhost:5000/api/auth/register`
* **Body (JSON):**
```json
{
  "name": "Dhinesh Kumar",
  "regNo": "720724110026",
  "email": "dhinesh@campus.edu",
  "department": "Computer Science",
  "password": "password123"
}
```

### 2. Report Lost Item
* **POST** `http://localhost:5000/api/lost-items`
* **Headers:** `Authorization: Bearer <token>`
* **Body (JSON):**
```json
{
  "title": "Blue Milton Water Bottle",
  "description": "1L insulated bottle with initials on bottom",
  "categoryId": 1,
  "locationId": 1
}
```
