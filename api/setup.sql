-- Insert sample admin account into existing login table
-- Username: admin1, Password: admin1

INSERT INTO login (username, password, full_name, role, created_at, updated_at) 
VALUES ('admin1', 'admin1', 'Administrator', 'admin', UNIX_TIMESTAMP(), UNIX_TIMESTAMP())
ON DUPLICATE KEY UPDATE username = username;

-- Add more sample users if needed
INSERT INTO login (username, password, full_name, role, created_at, updated_at) 
VALUES 
('employee1', 'employee1', 'John Doe', 'employee', UNIX_TIMESTAMP(), UNIX_TIMESTAMP()),
('employee2', 'employee2', 'Jane Smith', 'employee', UNIX_TIMESTAMP(), UNIX_TIMESTAMP())
ON DUPLICATE KEY UPDATE username = username;
