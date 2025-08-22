<?php
require __DIR__ . '/src/config.php';

$error = null;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
	$password = $_POST['password'] ?? '';
	if ($password === $ADMIN_PASSWORD) {
		$_SESSION['admin_logged_in'] = true;
		header('Location: /admin/index.php');
		exit();
	} else {
		$error = 'Invalid password';
	}
}
?>
<!doctype html>
<html>
<head>
	<meta charset="utf-8">
	<title>Admin Login</title>
	<style>
		body { font-family: Arial, sans-serif; display: grid; place-items: center; height: 100vh; }
		form { border: 1px solid #ddd; padding: 20px; border-radius: 8px; }
		input { padding: 8px; }
		button { padding: 8px 12px; }
		.error { color: red; }
	</style>
</head>
<body>
	<form method="post">
		<h2>Admin Login</h2>
		<?php if ($error): ?><div class="error"><?php echo htmlspecialchars($error); ?></div><?php endif; ?>
		<p><input type="password" name="password" placeholder="Password" required></p>
		<p><button type="submit">Login</button></p>
	</form>
</body>
</html>