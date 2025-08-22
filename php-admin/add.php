<?php
require __DIR__ . '/src/config.php';
require_admin();

$msg = null;
$error = null;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
	$q = $_POST['question_text'] ?? '';
	$a = $_POST['option_a'] ?? '';
	$b = $_POST['option_b'] ?? '';
	$c = $_POST['option_c'] ?? '';
	$d = $_POST['option_d'] ?? '';
	$co = $_POST['correct_option'] ?? '';
	$ad = $_POST['available_date'] ?? '';
	$cat = $_POST['category'] ?? null;
	if ($q && $a && $b && $c && $d && in_array($co, ['A','B','C','D']) && $ad) {
		$stmt = $mysqli->prepare('INSERT INTO questions (question_text, option_a, option_b, option_c, option_d, correct_option, available_date, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
		$stmt->bind_param('ssssssss', $q, $a, $b, $c, $d, $co, $ad, $cat);
		if ($stmt->execute()) { $msg = 'Question added.'; } else { $error = 'Insert failed: '.$stmt->error; }
		$stmt->close();
	} else {
		$error = 'Please fill all fields correctly.';
	}
}
?>
<!doctype html>
<html>
<head>
	<meta charset="utf-8">
	<title>Add Question</title>
	<style>
		body { font-family: Arial, sans-serif; margin: 20px; }
		input, textarea, select { width: 100%; padding: 8px; margin: 6px 0; }
		button { padding: 8px 12px; }
		.notice { color: green; }
		.error { color: red; }
	</style>
</head>
<body>
	<h1>Add Question</h1>
	<p><a href="/admin/index.php">Back</a></p>
	<?php if ($msg): ?><div class="notice"><?php echo htmlspecialchars($msg); ?></div><?php endif; ?>
	<?php if ($error): ?><div class="error"><?php echo htmlspecialchars($error); ?></div><?php endif; ?>
	<form method="post">
		<label>Available Date</label>
		<input type="date" name="available_date" required />
		<label>Category (optional)</label>
		<input type="text" name="category" />
		<label>Question</label>
		<textarea name="question_text" rows="3" required></textarea>
		<label>Option A</label>
		<input type="text" name="option_a" required />
		<label>Option B</label>
		<input type="text" name="option_b" required />
		<label>Option C</label>
		<input type="text" name="option_c" required />
		<label>Option D</label>
		<input type="text" name="option_d" required />
		<label>Correct Option</label>
		<select name="correct_option" required>
			<option value="A">A</option>
			<option value="B">B</option>
			<option value="C">C</option>
			<option value="D">D</option>
		</select>
		<button type="submit">Save</button>
	</form>
</body>
</html>