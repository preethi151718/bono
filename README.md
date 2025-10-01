# Bonafide Certificate Request and Generation System

A comprehensive web application for managing bonafide certificate requests with a multi-level approval workflow.

## Features

- **Multi-role Authentication**: Students, Tutors, HODs, and Admin
- **Request Workflow**: Student → Tutor → HOD → Admin → Approved
- **Progress Tracking**: Real-time status updates for students
- **Certificate Generation**: Professional certificate download
- **Department Management**: CSE, CSE(AI&ML), and ECE departments

## Database Setup

1. Install PostgreSQL and create a database named `bonafide_system`
2. Run the SQL commands from `database-setup.sql` to create tables
3. Update the database credentials in `.env` file

## Default Login Credentials

### Students
- **CSE Students**: 201@gmail.com (password: 201), 202@gmail.com (password: 202), 203@gmail.com (password: 203)
- **CSE(AI&ML) Students**: 301@gmail.com (password: 301), 302@gmail.com (password: 302)
- **ECE Students**: 401@gmail.com (password: 401), 402@gmail.com (password: 402)

### Staff
- **Tutors**: 
  - CSE: tutor.cse@college.edu (password: tutor123)
  - CSE(AI&ML): tutor.cseai@college.edu (password: tutor123)
  - ECE: tutor.ece@college.edu (password: tutor123)
- **HODs**: 
  - CSE: hod.cse@college.edu (password: hod123)
  - ECE: hod.ece@college.edu (password: hod123)
- **Admin**: admin@college.edu (password: admin123)

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up your PostgreSQL database and update `.env` file

3. Start the application:
   ```bash
   npm run dev
   ```

This will start both the frontend (port 5173) and backend (port 3001) servers.

## Workflow

1. **Student** submits a certificate request with required details
2. **Tutor** reviews and approves/rejects the request
3. **HOD** performs the second level of approval
4. **Admin** gives final approval and generates certificate number
5. **Student** can download the approved certificate

## Technology Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: PostgreSQL
- **Authentication**: bcrypt for password hashing