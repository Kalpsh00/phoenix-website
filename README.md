# Phoenix Infraub Services Website & Recruitment Portal

A full-stack business website and recruitment portal for **Phoenix Infraub Services**.

The platform includes a modern public website, service pages, candidate dashboard, employer dashboard, admin dashboard, CRM/service request management, email notifications, forgot password flow, and Claude AI assistant integration.

---

## 🚀 Features

### Public Website
- Modern responsive landing page
- Company profile and brand information
- Service sections and separate service pages
- Google Maps section
- Newsletter subscription
- Contact / service request form
- WhatsApp button
- Claude AI assistant integration
- SEO-friendly structure

### Service Pages
Dedicated pages for:

- Recruitment Services
- Manpower Services
- Payroll Services
- PF & ESIC Consultancy
- Government Digital Services
- eCommerce Services
- Digital Marketing
- Graphic Design
- Video Editing
- Website Development

### Candidate Portal
- Candidate registration and login
- Resume upload
- Live job board
- Apply to jobs
- Withdraw application
- Re-apply after withdrawal
- Application tracking
- Profile management
- Secure email update
- Password update
- Account deletion
- Profile strength calculation

### Employer Portal
- Employer registration and login
- Post jobs
- Edit/manage jobs
- View applicants
- View resumes
- Update applicant status
- Reject applicants with automatic removal
- Send hired email notification
- Rename company securely
- Delete employer account
- Employer analytics

### Admin Portal
- Secure hidden access code flow
- Admin login
- CRM lead pipeline
- Service requests
- All applications
- Active jobs moderation
- Real analytics
- Quote/service request tracking
- Dashboard activity feed

### Security
- JWT authentication
- Bcrypt password hashing
- Strong password validation
- Forgot password reset tokens
- One-time password reset links
- Admin access code protection
- Admin login route protection
- Rate limiting
- Helmet security headers
- Role-based authorization
- Secure file upload filtering

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- Bcrypt
- Multer
- Cloudinary
- Nodemailer
- Anthropic Claude API
- HTML / CSS / JavaScript
- Tailwind CDN used in dashboard pages

---

## 📁 Project Structure

```txt
phoenix-website/
│
├── server.js
├── package.json
├── package-lock.json
├── railway.json
├── README.md
│
├── index.html
├── reset-password.html
├── candidate-dashboard.html
├── employer-dashboard.html
├── admin.html
├── admin-login.html
│
├── service-recruitment.html
├── service-manpower.html
├── service-payroll.html
├── service-pf-esic.html
├── service-government.html
├── service-ecommerce.html
├── service-digital-marketing.html
├── service-graphic-design.html
├── service-video-editing.html
├── service-website-development.html
│
├── robots.txt
├── sitemap.xml
│
└── assets/
    └── images/
        └── logo_icon.jpeg
