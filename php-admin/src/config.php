<?php
session_start();
$DB_HOST = getenv('DB_HOST') ?: '127.0.0.1';
$DB_USER = getenv('DB_USER') ?: 'root';
$DB_PASSWORD = getenv('DB_PASSWORD') ?: '';
$DB_NAME = getenv('DB_NAME') ?: 'gkgs';
$ADMIN_PASSWORD = getenv('ADMIN_PASSWORD') ?: 'admin';

$mysqli = new mysqli($DB_HOST, $DB_USER, $DB_PASSWORD, $DB_NAME, 3306);
if ($mysqli->connect_errno) {
	die('Failed to connect to MySQL: ' . $mysqli->connect_error);
}

function require_admin() {
	if (!isset($_SESSION['admin_logged_in']) || !$_SESSION['admin_logged_in']) {
		header('Location: /admin/login.php');
		exit();
	}
}
?>