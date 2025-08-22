<?php
require __DIR__ . '/src/config.php';
require_admin();

$result = $mysqli->query("SELECT id, question_text, available_date, correct_option FROM questions ORDER BY available_date DESC LIMIT 100");
?>
<!doctype html>
<html>
<head>
	<meta charset="utf-8">
	<title>Admin - Questions</title>
	<style>
		body { font-family: Arial, sans-serif; margin: 20px; }
		a { text-decoration: none; }
		table { border-collapse: collapse; width: 100%; }
		th, td { border: 1px solid #ddd; padding: 8px; }
		th { background: #f3f3f3; }
	</style>
</head>
<body>
	<h1>Questions</h1>
	<p><a href="/admin/add.php">Add Question</a> | <a href="/admin/logout.php">Logout</a></p>
	<table>
		<tr><th>ID</th><th>Date</th><th>Question</th><th>Correct</th></tr>
		<?php while($row = $result->fetch_assoc()): ?>
		<tr>
			<td><?php echo htmlspecialchars($row['id']); ?></td>
			<td><?php echo htmlspecialchars($row['available_date']); ?></td>
			<td><?php echo htmlspecialchars(mb_strimwidth($row['question_text'], 0, 120, '...')); ?></td>
			<td><?php echo htmlspecialchars($row['correct_option']); ?></td>
		</tr>
		<?php endwhile; ?>
	</table>
</body>
</html>