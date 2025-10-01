-- Create database and tables for Bonafide Certificate System

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('STUDENT', 'TUTOR', 'HOD', 'ADMIN')),
    department VARCHAR(100),
    roll_number VARCHAR(50),
    year_of_study INTEGER,
    phone VARCHAR(15),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create certificate_requests table
CREATE TABLE IF NOT EXISTS certificate_requests (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES users(id),
    purpose VARCHAR(500) NOT NULL,
    reason TEXT,
    semester VARCHAR(10),
    cgpa DECIMAL(3,2),
    status VARCHAR(50) DEFAULT 'PENDING_TUTOR' CHECK (status IN ('PENDING_TUTOR', 'PENDING_HOD', 'PENDING_ADMIN', 'APPROVED', 'REJECTED')),
    tutor_approval BOOLEAN DEFAULT FALSE,
    tutor_approved_by INTEGER REFERENCES users(id),
    tutor_approved_at TIMESTAMP,
    tutor_comments TEXT,
    hod_approval BOOLEAN DEFAULT FALSE,
    hod_approved_by INTEGER REFERENCES users(id),
    hod_approved_at TIMESTAMP,
    hod_comments TEXT,
    admin_approval BOOLEAN DEFAULT FALSE,
    admin_approved_by INTEGER REFERENCES users(id),
    admin_approved_at TIMESTAMP,
    admin_comments TEXT,
    certificate_number VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert users (Students, Tutors, HODs, Admin)
INSERT INTO users (email, password_hash, name, role, department, roll_number, year_of_study, phone) VALUES
-- CSE Students
('201@gmail.com', '$2b$10$example1', 'Student CSE 201', 'STUDENT', 'CSE', '201', 3, '9876543201'),
('202@gmail.com', '$2b$10$example2', 'Student CSE 202', 'STUDENT', 'CSE', '202', 3, '9876543202'),
('203@gmail.com', '$2b$10$example3', 'Student CSE 203', 'STUDENT', 'CSE', '203', 3, '9876543203'),

-- CSE(AI&ML) Students
('301@gmail.com', '$2b$10$example4', 'Student CSE AI 301', 'STUDENT', 'CSE(AI&ML)', '301', 2, '9876543301'),
('302@gmail.com', '$2b$10$example5', 'Student CSE AI 302', 'STUDENT', 'CSE(AI&ML)', '302', 2, '9876543302'),

-- ECE Students
('401@gmail.com', '$2b$10$example6', 'Student ECE 401', 'STUDENT', 'ECE', '401', 4, '9876543401'),
('402@gmail.com', '$2b$10$example7', 'Student ECE 402', 'STUDENT', 'ECE', '402', 4, '9876543402'),

-- Tutors
('tutor.cse@college.edu', '$2b$10$tutorCSE', 'Dr. CSE Tutor', 'TUTOR', 'CSE', NULL, NULL, '9876540001'),
('tutor.cseai@college.edu', '$2b$10$tutorCSEAI', 'Dr. CSE AI Tutor', 'TUTOR', 'CSE(AI&ML)', NULL, NULL, '9876540002'),
('tutor.ece@college.edu', '$2b$10$tutorECE', 'Dr. ECE Tutor', 'TUTOR', 'ECE', NULL, NULL, '9876540003'),

-- HODs
('hod.cse@college.edu', '$2b$10$hodCSE', 'Prof. CSE HOD', 'HOD', 'CSE', NULL, NULL, '9876550001'),
('hod.ece@college.edu', '$2b$10$hodECE', 'Prof. ECE HOD', 'HOD', 'ECE', NULL, NULL, '9876550002'),

-- Admin
('admin@college.edu', '$2b$10$adminPass', 'System Administrator', 'ADMIN', 'ADMIN', NULL, NULL, '9876560001');

-- Note: The password hashes above are placeholders. 
-- The actual hashes will be generated when users are created through the application.
-- Default passwords:
-- Students: their roll numbers (201, 202, 203, 301, 302, 401, 402)
-- Tutors: tutor123
-- HODs: hod123
-- Admin: admin123