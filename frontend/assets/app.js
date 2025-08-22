(function() {
	const state = {
		token: null,
		selectedOption: null,
		currentQuestion: null
	};

	const els = {
		themeToggle: document.getElementById('themeToggle'),
		openAuth: document.getElementById('openAuth'),
		authModal: document.getElementById('authModal'),
		closeAuth: document.getElementById('closeAuth'),
		authForm: document.getElementById('authForm'),
		loginBtn: document.getElementById('loginBtn'),
		signupBtn: document.getElementById('signupBtn'),
		questionText: document.getElementById('questionText'),
		options: document.getElementById('options'),
		submitAnswer: document.getElementById('submitAnswer'),
		result: document.getElementById('result'),
		streak: document.getElementById('streakValue')
	};

	function setTheme(light) {
		if (light) document.body.classList.add('light'); else document.body.classList.remove('light');
		localStorage.setItem('theme', light ? 'light' : 'dark');
	}

	function toggleTheme() {
		setTheme(!document.body.classList.contains('light'));
	}

	function openAuth() { els.authModal.classList.remove('hidden'); }
	function closeAuthModal() { els.authModal.classList.add('hidden'); }

	async function api(path, method = 'GET', body) {
		const opts = { method, headers: { 'Content-Type': 'application/json' } };
		if (state.token) opts.headers['Authorization'] = `Bearer ${state.token}`;
		if (body) opts.body = JSON.stringify(body);
		const res = await fetch(`/api${path}`, opts);
		if (!res.ok) throw new Error(await res.text());
		return res.json();
	}

	function renderQuestion(q) {
		state.currentQuestion = q;
		state.selectedOption = null;
		els.questionText.textContent = q.questionText;
		els.options.innerHTML = '';
		['A','B','C','D'].forEach((key) => {
			const text = q[`option${key}`];
			const li = document.createElement('li');
			li.textContent = `${key}. ${text}`;
			li.addEventListener('click', () => {
				state.selectedOption = key;
				[...els.options.children].forEach(c => c.classList.remove('selected'));
				li.classList.add('selected');
				els.submitAnswer.disabled = false;
			});
			els.options.appendChild(li);
		});
		els.submitAnswer.disabled = true;
		els.result.textContent = '';
	}

	async function loadDaily() {
		try {
			const data = await api('/quiz/daily');
			renderQuestion(data);
		} catch (e) {
			els.questionText.textContent = 'Could not load question.';
		}
	}

	async function handleAuth(e, mode) {
		e.preventDefault();
		const email = document.getElementById('email').value.trim();
		const password = document.getElementById('password').value;
		try {
			const data = await api(`/auth/${mode}`, 'POST', { email, password });
			state.token = data.token;
			localStorage.setItem('token', state.token);
			closeAuthModal();
			await loadDaily();
		} catch (err) {
			alert('Auth failed.');
		}
	}

	async function submitAnswer() {
		if (!state.token) { openAuth(); return; }
		if (!state.selectedOption || !state.currentQuestion) return;
		try {
			const res = await api('/quiz/answer', 'POST', {
				questionId: state.currentQuestion.id,
				selectedOption: state.selectedOption
			});
			els.result.textContent = res.isCorrect ? '✅ Correct!' : '❌ Incorrect';
			els.streak.textContent = `${res.streakDays} day${res.streakDays === 1 ? '' : 's'}`;
		} catch (e) {
			els.result.textContent = 'Submission failed.';
		}
	}

	// Wire events
	els.themeToggle.addEventListener('click', toggleTheme);
	els.openAuth.addEventListener('click', openAuth);
	els.closeAuth.addEventListener('click', closeAuthModal);
	els.authForm.addEventListener('submit', (e) => handleAuth(e, 'login'));
	els.signupBtn.addEventListener('click', (e) => handleAuth(e, 'register'));
	els.submitAnswer.addEventListener('click', submitAnswer);

	// Init
	setTheme(localStorage.getItem('theme') === 'light');
	const savedToken = localStorage.getItem('token');
	if (savedToken) state.token = savedToken;
	loadDaily();
})();