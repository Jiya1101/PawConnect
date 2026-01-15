🐾 PawConnect

PawConnect is a full-stack web platform designed to streamline pet adoption and animal welfare by connecting shelters, rescuers, and potential adopters through a centralized, easy-to-use system.

The platform focuses on transparency, accessibility, and efficient pet listing management.

🚀 Overview

PawConnect enables:

Shelters and rescuers to list pets for adoption

Admins to review and manage listings

Users to browse available pets and contact shelters directly

The project was built to simulate a real-world CRUD-based platform with authentication, role-based access, and database integration.

🧠 Key Features

🐶 Pet listing submission form

🛠️ Admin dashboard for review & approval

🔐 User authentication (login system)

👥 Role-based access (Admin / Shelter / Adopter)

🗂️ MongoDB-backed persistent storage

🖼️ Image upload for pet profiles

📄 Dynamic rendering of pet data

🛠️ Tech Stack
Frontend

HTML

CSS

JavaScript

Backend

Node.js

Express.js

Database

MongoDB (Compass)

Mongoose

Other Tools

Multer (image uploads)

AJAX (dynamic requests)

📂 Project Structure
pawconnect/
│
├── public/            # Static assets (CSS, JS, images)
├── views/             # Frontend pages
├── models/            # Mongoose schemas
├── routes/            # Express routes
├── controllers/       # Business logic
├── uploads/           # Uploaded pet images
├── app.js              # Server entry point
└── README.md

⚙️ How It Works

User Registration/Login

Users authenticate via the login system

Role determines available actions

Pet Listing

Shelters submit pet details via a form

Images are uploaded using Multer

Data is stored in MongoDB

Admin Review

Admin reviews submitted listings

Approved listings appear on the public page

Pet Browsing

Users browse approved pets

Contact shelters directly for adoption

▶️ Running Locally
1. Clone the repository
git clone https://github.com/your-username/pawconnect.git
cd pawconnect

2. Install dependencies
npm install

3. Start MongoDB

Make sure MongoDB Compass / local MongoDB server is running.

4. Run the server
node app.js

5. Open in browser
http://localhost:3000

