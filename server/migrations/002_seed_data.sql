-- Migration 002: Sample Seed Data (passwords hashed with bcrypt for 'password123' / 'admin123')

INSERT INTO categories (name, icon) VALUES
  ('Electronics', 'Laptop'),
  ('ID / Cards', 'CreditCard'),
  ('Bags & Wallets', 'Briefcase'),
  ('Keys', 'Key'),
  ('Stationery & Books', 'BookOpen'),
  ('Clothing & Accessories', 'Shirt'),
  ('Other', 'Package')
ON CONFLICT (name) DO NOTHING;

INSERT INTO locations (name, building) VALUES
  ('Central Library — 2nd Floor', 'Library Block'),
  ('Main Canteen & Food Court', 'Student Center'),
  ('Block-A Corridor', 'Academic Block A'),
  ('Block-B Ground Floor', 'Academic Block B'),
  ('Computer Lab 3', 'IT Wing'),
  ('Exam Hall A', 'Examination Block'),
  ('Main Parking Lot', 'Campus Gate 1'),
  ('Hostel Block-C', 'Residential')
ON CONFLICT (name) DO NOTHING;

-- Password hash for 'admin123' & 'student123' (bcrypt 10 rounds)
INSERT INTO users (name, reg_no, email, password_hash, department, role) VALUES
  ('Campus Admin', 'admin', 'admin@campus.edu', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Student Affairs', 'admin'),
  ('Dhinesh Kumar', '720724110026', 'dhinesh@campus.edu', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Computer Science', 'student'),
  ('Arun M', '20EC081', 'arun.m@campus.edu', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Electronics & Communication', 'student')
ON CONFLICT (reg_no) DO NOTHING;
