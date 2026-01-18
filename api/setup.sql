-- Team Directory Database Setup
-- This script creates the Employees table and populates it with sample data

-- Create Employees table
CREATE TABLE IF NOT EXISTS Employees (
    ID INTEGER PRIMARY KEY AUTOINCREMENT,
    FirstName TEXT NOT NULL,
    LastName TEXT NOT NULL,
    Role TEXT NOT NULL
);

-- Insert professional dummy records
INSERT INTO Employees (FirstName, LastName, Role) VALUES 
    ('Sarah', 'Anderson', 'Senior Software Engineer'),
    ('Michael', 'Chen', 'Product Manager'),
    ('Jennifer', 'Martinez', 'UX/UI Designer'),
    ('David', 'Thompson', 'Full Stack Developer'),
    ('Emily', 'Roberts', 'DevOps Engineer');
