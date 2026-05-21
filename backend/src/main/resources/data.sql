-- Default admin user: userId=admin123, password=Admin@1234
-- BCrypt hash of Admin@1234
INSERT INTO APP_USER (USER_ID, PASSWORD_HASH)
SELECT 'admin123', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi'
WHERE NOT EXISTS (SELECT 1 FROM APP_USER WHERE USER_ID = 'admin123');
