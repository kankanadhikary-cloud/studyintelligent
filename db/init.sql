-- Schema for Daily GK/GS app
CREATE DATABASE IF NOT EXISTS gkgs CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gkgs;

CREATE TABLE IF NOT EXISTS users (
	id INT AUTO_INCREMENT PRIMARY KEY,
	email VARCHAR(255) NOT NULL UNIQUE,
	password_hash VARCHAR(255) NOT NULL,
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS questions (
	id INT AUTO_INCREMENT PRIMARY KEY,
	question_text TEXT NOT NULL,
	option_a VARCHAR(255) NOT NULL,
	option_b VARCHAR(255) NOT NULL,
	option_c VARCHAR(255) NOT NULL,
	option_d VARCHAR(255) NOT NULL,
	correct_option ENUM('A','B','C','D') NOT NULL,
	available_date DATE NOT NULL,
	category VARCHAR(100) DEFAULT NULL,
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	UNIQUE KEY uniq_available_date (available_date)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS user_answers (
	id INT AUTO_INCREMENT PRIMARY KEY,
	user_id INT NOT NULL,
	question_id INT NOT NULL,
	selected_option ENUM('A','B','C','D') NOT NULL,
	is_correct TINYINT(1) NOT NULL,
	answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT fk_user_answers_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
	CONSTRAINT fk_user_answers_question FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
	KEY idx_user_date (user_id, answered_at)
) ENGINE=InnoDB;

-- Seed a few days of questions
INSERT INTO questions (question_text, option_a, option_b, option_c, option_d, correct_option, available_date, category) VALUES
('What is the capital of India?', 'Mumbai', 'New Delhi', 'Kolkata', 'Chennai', 'B', CURRENT_DATE, 'Geography')
ON DUPLICATE KEY UPDATE question_text=VALUES(question_text), option_a=VALUES(option_a), option_b=VALUES(option_b), option_c=VALUES(option_c), option_d=VALUES(option_d), correct_option=VALUES(correct_option), category=VALUES(category);

INSERT INTO questions (question_text, option_a, option_b, option_c, option_d, correct_option, available_date, category) VALUES
('Who wrote the Indian National Anthem?', 'Rabindranath Tagore', 'Bankim Chandra Chatterjee', 'Mahatma Gandhi', 'Sarojini Naidu', 'A', DATE_SUB(CURRENT_DATE, INTERVAL 1 DAY), 'History')
ON DUPLICATE KEY UPDATE question_text=VALUES(question_text), option_a=VALUES(option_a), option_b=VALUES(option_b), option_c=VALUES(option_c), option_d=VALUES(option_d), correct_option=VALUES(correct_option), category=VALUES(category);

INSERT INTO questions (question_text, option_a, option_b, option_c, option_d, correct_option, available_date, category) VALUES
('What is the chemical symbol for Gold?', 'Au', 'Ag', 'Fe', 'Cu', 'A', DATE_SUB(CURRENT_DATE, INTERVAL 2 DAY), 'Science')
ON DUPLICATE KEY UPDATE question_text=VALUES(question_text), option_a=VALUES(option_a), option_b=VALUES(option_b), option_c=VALUES(option_c), option_d=VALUES(option_d), correct_option=VALUES(correct_option), category=VALUES(category);