-- Fix the login table structure
ALTER TABLE `login` 
MODIFY COLUMN `id` INT AUTO_INCREMENT PRIMARY KEY,
MODIFY COLUMN `full_name` VARCHAR(100) NOT NULL,
MODIFY COLUMN `role` VARCHAR(20) NOT NULL DEFAULT 'employee';

-- Clear existing data (optional)
TRUNCATE TABLE `login`;

-- Insert admin account with correct data types
INSERT INTO `login` (`username`, `password`, `full_name`, `role`, `created_at`, `updated_at`) 
VALUES ('admin1', 'admin1', 'Administrator', 'admin', UNIX_TIMESTAMP(), UNIX_TIMESTAMP());
