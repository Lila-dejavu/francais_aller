// ===== Cap DELF B1 — Main Application Controller (Fast, Modular, Zero Lag) =====
(function () {
	'use strict';

	const ALL_UNITS = [
		...(window.CURRICULUM_PART1 || []),
		...(window.CURRICULUM_PART2 || [])
	];

	function esc(str) {
		return String(str || '')
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;');
	}

	function shuffle(arr) {
		const copy = arr.slice();
		for (let i = copy.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[copy[i], copy[j]] = [copy[j], copy[i]];
		}
		return copy;
	}

	// Normalize French answer for forgiving punctuation/spacing check while distinguishing accents
	function normExact(str) {
		return String(str || '')
			.trim()
			.toLowerCase()
			.replace(/[’‘]/g, "'")
			.replace(/[.,!?;:«»"()]/g, '')
			.replace(/\s+/g, ' ')
			.trim();
	}

	function stripAccents(str) {
		return normExact(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
	}

	function countFrenchWords(text) {
		const cleaned = String(text || '').trim();
		if (!cleaned) return 0;
		// Standard DELF word counting splits spaces and apostrophes/hyphens roughly by word tokens
		const tokens = cleaned.match(/[A-Za-zÀ-ÖØ-öø-ÿ0-9]+/g);
		return tokens ? tokens.length : 0;
	}

	function insertAtCursor(inputEl, text) {
		if (!inputEl) return;
		const start = inputEl.selectionStart || 0;
		const end = inputEl.selectionEnd || 0;
		const val = inputEl.value;
		inputEl.value = val.slice(0, start) + text + val.slice(end);
		inputEl.focus();
		const pos = start + text.length;
		inputEl.setSelectionRange(pos, pos);
		inputEl.dispatchEvent(new Event('input'));
	}

	const App = {
		activeTab: 'curriculum',
		activePhase: 'all',
		activeExamSubtab: 'reading',
		selectedReadingId: 'r1',
		selectedWritingId: 'w1',
		selectedSpeakingId: 's1',
		phraseTagFilter: 'all',
		phraseSearch: '',
		_toastTimer: null,

		init() {
			Storage.load();
			VoiceEngine.init(Storage.state.settings);

			this.bindTopbar();
			this.bindPhraseComposer();
			this.updateHeaderStats();
			this.renderCurriculum();
			this.renderExamStudio();
			this.renderPhrasebook();
			this.renderSrsDashboard();
		},

		toast(msg) {
			const el = document.getElementById('toast');
			if (!el) return;
			el.textContent = msg;
			el.classList.remove('hidden');
			clearTimeout(this._toastTimer);
			this._toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
		},

		// ---------------- TOPBAR & NAV ----------------
		bindTopbar() {
			// Main tabs
			document.querySelectorAll('#mainNav .nav-tab').forEach(btn => {
				btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
			});

			// Quick due pill
			const duePill = document.getElementById('quickDuePill');
			if (duePill) duePill.addEventListener('click', () => this.switchTab('srs'));

			// Voice autoPlay toggle
			const autoBtn = document.getElementById('autoPlayBtn');
			const syncAutoBtn = () => {
				const on = VoiceEngine.autoPlay;
				autoBtn.classList.toggle('active', on);
				autoBtn.textContent = on ? '🔊 自動朗讀：開' : '🔇 自動朗讀：關';
			};
			syncAutoBtn();
			autoBtn.addEventListener('click', () => {
				VoiceEngine.autoPlay = !VoiceEngine.autoPlay;
				Storage.state.settings.autoPlay = VoiceEngine.autoPlay;
				Storage.save();
				syncAutoBtn();
			});

			// Voice speed slider
			const rateSlider = document.getElementById('rateSlider');
			const rateVal = document.getElementById('rateVal');
			rateSlider.value = String(VoiceEngine.rate);
			rateVal.textContent = `${VoiceEngine.rate}x`;
			rateSlider.addEventListener('input', () => {
				const r = VoiceEngine.setRate(rateSlider.value);
				rateVal.textContent = `${r}x`;
				Storage.state.settings.rate = r;
				Storage.save();
			});

			// Exam subtabs
			document.querySelectorAll('#examSubtabBar .subtab-btn').forEach(btn => {
				btn.addEventListener('click', () => {
					this.activeExamSubtab = btn.dataset.subtab;
					document.querySelectorAll('#examSubtabBar .subtab-btn').forEach(b => b.classList.toggle('active', b === btn));
					this.renderExamStudio();
				});
			});
		},

		switchTab(tabId) {
			VoiceEngine.stop();
			this.activeTab = tabId;
			document.querySelectorAll('#mainNav .nav-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
			document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tabId}`));

			if (tabId === 'curriculum') {
				document.getElementById('unitWorkspace').classList.add('hidden');
				document.getElementById('curriculumOverview').classList.remove('hidden');
				this.renderCurriculum();
			} else if (tabId === 'phrases') {
				document.getElementById('phrasesPracticeView').classList.add('hidden');
				document.getElementById('phrasesMainView').classList.remove('hidden');
				this.renderPhrasebook();
			} else if (tabId === 'srs') {
				document.getElementById('srsSessionView').classList.add('hidden');
				document.getElementById('srsDashboard').classList.remove('hidden');
				this.renderSrsDashboard();
			}
		},

		updateHeaderStats() {
			const completedCount = Object.keys(Storage.state.completedUnits || {}).length;
			const srsStats = Storage.getAllSrsStats();
			document.getElementById('statStreak').textContent = String(Storage.state.streak.count || 0);
			document.getElementById('statUnits').textContent = String(completedCount);
			document.getElementById('statDue').textContent = String(srsStats.due);
			document.getElementById('phraseCountBadge').textContent = String((Storage.state.userPhrases || []).length);
			document.getElementById('srsCountBadge').textContent = String(srsStats.due);
		},

		// ---------------- TAB 1: PROGRESSIVE CURRICULUM ----------------
		renderCurriculum() {
			this.updateHeaderStats();
			const completed = Storage.state.completedUnits || {};
			const nextUnit = ALL_UNITS.find(u => !completed[u.id]) || ALL_UNITS[ALL_UNITS.length - 1];
			const dueCount = Storage.getAllSrsStats().due;

			// Hero Recommendation Card
			const hero = document.getElementById('heroRecommendation');
			hero.innerHTML = `
				<div>
					<div class="hero-kicker">今日推薦學習・預計 8–10 分鐘</div>
					<h2>第 ${nextUnit.num} 單元：${esc(nextUnit.title)}</h2>
					<p>${esc(nextUnit.level)}｜${esc(nextUnit.goal)}</p>
				</div>
				<div class="hero-actions">
					<button type="button" class="btn btn-primary" id="heroStartUnitBtn">🚀 開始今日單元</button>
					${dueCount > 0 ? `<button type="button" class="btn btn-secondary" id="heroStartSrsBtn">🔄 先複習到期 ${dueCount} 題</button>` : ''}
				</div>
			`;
			document.getElementById('heroStartUnitBtn').addEventListener('click', () => this.openUnitLesson(nextUnit.id));
			const srsBtn = document.getElementById('heroStartSrsBtn');
			if (srsBtn) srsBtn.addEventListener('click', () => { this.switchTab('srs'); this.startSrsSession(); });

			// Phase filter pills
			const bar = document.getElementById('phaseFilterBar');
			const filters = [
				{ id: 'all', label: '全部 24 單元' },
				...(window.CURRICULUM_PHASES || []).map(p => ({ id: String(p.id), label: p.badge }))
			];
			bar.innerHTML = filters.map(f => `
				<button type="button" class="filter-pill ${this.activePhase === f.id ? 'active' : ''}" data-phase="${f.id}">${esc(f.label)}</button>
			`).join('');
			bar.querySelectorAll('.filter-pill').forEach(btn => {
				btn.addEventListener('click', () => {
					this.activePhase = btn.dataset.phase;
					this.renderCurriculum();
				});
			});

			// Unit Cards grouped by Phase
			const grid = document.getElementById('unitGrid');
			const phases = (window.CURRICULUM_PHASES || []).filter(p => this.activePhase === 'all' || String(p.id) === this.activePhase);
			let html = '';
			phases.forEach(phase => {
				html += `
					<div class="phase-heading">
						<h3>${esc(phase.badge)} — ${esc(phase.title)}</h3>
						<p>${esc(phase.desc)}</p>
					</div>
				`;
				const units = ALL_UNITS.filter(u => u.phase === phase.id);
				units.forEach(u => {
					const rec = completed[u.id];
					const stars = rec ? '⭐'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars) : '☆☆☆';
					const lvClass = u.level === 'B1' ? 'lv-b1' : '';
					html += `
						<div class="unit-card ${rec ? 'is-done' : ''}" data-unit-id="${u.id}">
							<div>
								<div class="unit-card-top">
									<span class="level-tag ${lvClass}">單元 ${u.num}・${esc(u.level)}</span>
									<span class="unit-stars" title="${rec ? `最佳成績 ${rec.bestScore}/${rec.total}` : '尚未挑戰'}">${stars}</span>
								</div>
								<h4 style="margin-top:8px;">${esc(u.title)}</h4>
								<div class="unit-fr">${esc(u.frTitle)}</div>
							</div>
							<p class="unit-goal">${esc(u.goal)}</p>
						</div>
					`;
				});
			});
			grid.innerHTML = html;
			grid.querySelectorAll('.unit-card').forEach(card => {
				card.addEventListener('click', () => this.openUnitLesson(card.dataset.unitId));
			});
		},

		openUnitLesson(unitId) {
			const unit = ALL_UNITS.find(u => u.id === unitId);
			if (!unit) return;
			VoiceEngine.stop();

			document.getElementById('curriculumOverview').classList.add('hidden');
			const ws = document.getElementById('unitWorkspace');
			ws.classList.remove('hidden');

			const examplesHtml = unit.lesson.examples.map((ex, idx) => `
				<div class="example-row">
					<div>
						<div class="example-fr">${esc(ex.fr)}</div>
						<div class="example-zh">${esc(ex.zh)}</div>
					</div>
					<button type="button" class="speak-btn" data-speak-ex="${idx}">🔊 聽發音</button>
				</div>
			`).join('');

			const dialogueHtml = unit.lesson.dialogue.map((line, idx) => `
				<div class="dialogue-row">
					<div>
						<div><span class="speaker-badge">${esc(line.sp)}</span><span class="example-fr">${esc(line.fr)}</span></div>
						<div class="example-zh dialogue-zh">${esc(line.zh)}</div>
					</div>
					<button type="button" class="speak-btn" data-speak-dlg="${idx}">🔊</button>
				</div>
			`).join('');

			ws.innerHTML = `
				<div class="workspace-header">
					<button type="button" class="btn btn-ghost" id="backToUnitsBtn">← 返回課綱列表</button>
					<span class="level-tag ${unit.level === 'B1' ? 'lv-b1' : ''}">第 ${unit.num} 單元・${esc(unit.level)}</span>
				</div>
				<div class="lesson-box">
					<h2 style="margin:0 0 4px;color:var(--navy);">📖 ${esc(unit.title)}</h2>
					<div class="unit-fr" style="margin-bottom:8px;">${esc(unit.frTitle)}</div>
					<p class="muted" style="margin:0;">學習目標：${esc(unit.goal)}</p>

					<div class="grammar-callout"><strong>💡 今日核心文法與表達：</strong>\n${esc(unit.lesson.grammar)}</div>

					<h3 style="margin:16px 0 8px;color:var(--navy);font-size:1rem;">🗣️ 核心例句（點擊跟讀）</h3>
					<div class="example-list">${examplesHtml}</div>

					<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:16px;">
						<h3 style="margin:0;color:var(--navy);font-size:1rem;">🇫🇷 法國生活情境對話</h3>
						<div style="display:flex;gap:6px;">
							<button type="button" class="btn btn-ghost btn-sm" id="toggleDlgZhBtn">👁️ 隱藏中文練聽力</button>
							<button type="button" class="btn btn-secondary btn-sm" id="playFullDlgBtn">🔊 播放整段對話</button>
						</div>
					</div>
					<div class="dialogue-list">${dialogueHtml}</div>

					<div style="text-align:center;margin-top:22px;">
						<button type="button" class="btn btn-primary" id="startUnitQuizBtn" style="padding:12px 28px;font-size:1rem;">開始單元實戰練習（${unit.exercises.length} 題）→</button>
					</div>
				</div>
			`;

			document.getElementById('backToUnitsBtn').addEventListener('click', () => {
				VoiceEngine.stop();
				ws.classList.add('hidden');
				document.getElementById('curriculumOverview').classList.remove('hidden');
			});

			ws.querySelectorAll('[data-speak-ex]').forEach(btn => {
				btn.addEventListener('click', () => VoiceEngine.speak(unit.lesson.examples[Number(btn.dataset.speakEx)].fr));
			});
			ws.querySelectorAll('[data-speak-dlg]').forEach(btn => {
				btn.addEventListener('click', () => VoiceEngine.speak(unit.lesson.dialogue[Number(btn.dataset.speakDlg)].fr));
			});

			let zhHidden = false;
			document.getElementById('toggleDlgZhBtn').addEventListener('click', (e) => {
				zhHidden = !zhHidden;
				ws.querySelectorAll('.dialogue-zh').forEach(el => el.classList.toggle('hidden', zhHidden));
				e.target.textContent = zhHidden ? '👁️ 顯示中文翻譯' : '👁️ 隱藏中文練聽力';
			});

			document.getElementById('playFullDlgBtn').addEventListener('click', () => {
				const fullText = unit.lesson.dialogue.map(l => l.fr).join(' ... ');
				VoiceEngine.speak(fullText);
			});

			document.getElementById('startUnitQuizBtn').addEventListener('click', () => {
				this.runQuizSession({
					container: ws,
					title: `第 ${unit.num} 單元：${unit.title}`,
					questions: unit.exercises,
					unitId: unit.id,
					onExit: () => {
						ws.classList.add('hidden');
						document.getElementById('curriculumOverview').classList.remove('hidden');
						this.renderCurriculum();
					},
					onComplete: (correct, total) => {
						const stars = Storage.recordUnitComplete(unit.id, correct, total);
						this.updateHeaderStats();
						const nextU = ALL_UNITS.find(x => x.num === unit.num + 1);
						return {
							stars,
							nextLabel: nextU ? `前往第 ${nextU.num} 單元 →` : '回到課綱總覽',
							onNext: () => nextU ? this.openUnitLesson(nextU.id) : this.switchTab('curriculum')
						};
					}
				});
			});
		},

		// ---------------- SHARED INTERACTIVE QUIZ ENGINE ----------------
		runQuizSession({ container, title, questions, unitId, onExit, onComplete }) {
			let idx = 0;
			let correctCount = 0;
			const total = questions.length;
			const self = this;

			const renderQuestion = () => {
				VoiceEngine.stop();
				if (idx >= total) {
					const extra = onComplete ? onComplete(correctCount, total) : {};
					const pct = total ? Math.round((correctCount / total) * 100) : 100;
					const starStr = extra.stars ? '⭐'.repeat(extra.stars) + '☆'.repeat(3 - extra.stars) : '';
					container.innerHTML = `
						<div class="quiz-card" style="text-align:center;">
							<div style="font-size:2.4rem;margin-bottom:8px;">🎉</div>
							<h2 style="margin:0 0 6px;color:var(--navy);">練習完成！</h2>
							${starStr ? `<div style="font-size:1.5rem;margin-bottom:8px;">${starStr}</div>` : ''}
							<p style="font-size:1.05rem;">答對 <strong>${correctCount} / ${total}</strong> 題（正確率 ${pct}%）</p>
							<p class="muted small">答錯的題目已自動加入「🔄 錯題複習（SRS）」，答對的句子也已排進遺忘曲線複習！</p>
							<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:18px;">
								<button type="button" class="btn btn-secondary" id="quizRetryBtn">🔄 再練一次</button>
								<button type="button" class="btn btn-primary" id="quizNextActBtn">${esc(extra.nextLabel || '完成返回')}</button>
							</div>
						</div>
					`;
					document.getElementById('quizRetryBtn').addEventListener('click', () => { idx = 0; correctCount = 0; renderQuestion(); });
					document.getElementById('quizNextActBtn').addEventListener('click', () => extra.onNext ? extra.onNext() : onExit());
					return;
				}

				const q = questions[idx];
				const typeLabels = {
					listen: '🎧 純聽力盲測',
					choice: '🧩 文法與語境選擇',
					order: '🧱 法文句型重組',
					dictation: '⌨️ 聽寫與拼字練習'
				};

				let bodyHtml = '';
				if (q.type === 'listen') {
					const opts = shuffle(q.options);
					bodyHtml = `
						<div class="listen-box">
							<button type="button" class="btn btn-primary" id="replayListenBtn">🔊 播放法文音檔</button>
							<button type="button" class="btn btn-ghost btn-sm" id="slowListenBtn" style="margin-left:6px;">🐢 慢速 0.7x</button>
							<button type="button" class="btn btn-ghost btn-sm" id="peekTextBtn" style="margin-left:6px;">👁️ 看原文提示</button>
							<div class="listen-transcript hidden" id="listenTranscript">${esc(q.fr)}</div>
						</div>
						<div class="options-stack">
							${opts.map(o => `<button type="button" class="opt-btn" data-opt="${esc(o)}">${esc(o)}</button>`).join('')}
						</div>
					`;
				} else if (q.type === 'choice') {
					const opts = shuffle(q.options);
					bodyHtml = `
						<div class="options-stack">
							${opts.map(o => `<button type="button" class="opt-btn" data-opt="${esc(o)}">${esc(o)}</button>`).join('')}
						</div>
					`;
				} else if (q.type === 'order') {
					const words = shuffle(q.words);
					bodyHtml = `
						<div class="order-answer-zone" id="orderZone"><span class="muted small">點擊下方單字依序排成法文句子…</span></div>
						<div class="order-bank" id="orderBank">
							${words.map((w, i) => `<button type="button" class="word-chip" data-widx="${i}" data-word="${esc(w)}">${esc(w)}</button>`).join('')}
						</div>
						<div style="display:flex;gap:8px;flex-wrap:wrap;">
							<button type="button" class="btn btn-primary" id="checkOrderBtn">檢查句子</button>
							<button type="button" class="btn btn-ghost" id="resetOrderBtn">重排</button>
							<button type="button" class="btn btn-ghost" id="revealOrderBtn">看答案</button>
						</div>
					`;
				} else if (q.type === 'dictation') {
					const accents = (window.DELF_B1_EXAM && window.DELF_B1_EXAM.writingTools.accents) || ['à','é','è','ê','ç','ô','ù','œ'];
					bodyHtml = `
						<div style="margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap;">
							<button type="button" class="btn btn-secondary btn-sm" id="playDictBtn">🔊 聽法文發音</button>
							<button type="button" class="btn btn-ghost btn-sm" id="slowDictBtn">🐢 慢速 0.7x</button>
						</div>
						<input type="text" class="dictation-input" id="dictInput" placeholder="輸入法文句子..." autocomplete="off">
						<div class="mini-accent-bar" id="dictAccents">
							${accents.map(ch => `<button type="button" class="accent-key" data-ch="${esc(ch)}">${esc(ch)}</button>`).join('')}
						</div>
						<button type="button" class="btn btn-primary" id="checkDictBtn">提交答案</button>
					`;
				}

				const pct = Math.round((idx / total) * 100);
				container.innerHTML = `
					<div class="workspace-header">
						<button type="button" class="btn btn-ghost" id="exitQuizBtn">← 結束練習</button>
						<span class="muted small">${esc(title)}</span>
					</div>
					<div class="quiz-card">
						<div class="quiz-progress-row">
							<div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
							<strong class="small">${idx + 1} / ${total}</strong>
						</div>
						<span class="q-type-badge">${typeLabels[q.type] || '實戰練習'}</span>
						<h3 class="q-prompt">${esc(q.prompt)}</h3>
						${bodyHtml}
						<div id="quizFeedbackArea"></div>
					</div>
				`;

				document.getElementById('exitQuizBtn').addEventListener('click', () => { VoiceEngine.stop(); onExit(); });

				const showResult = (isCorrect, extraNote) => {
					if (isCorrect) correctCount++;
					Storage.touchStreak(isCorrect);
					Storage.recordSrsResult({ fr: q.fr, zh: q.zh, tip: q.tip, unitId: unitId || q.unitId }, isCorrect);
					self.updateHeaderStats();

					// Play French audio on reveal if autoPlay on
					if (VoiceEngine.autoPlay && q.fr) {
						VoiceEngine.speak(q.fr);
					}
					const fb = document.getElementById('quizFeedbackArea');
					fb.innerHTML = `
						<div class="feedback-box ${isCorrect ? 'ok' : 'bad'}">
							<div class="feedback-title">${isCorrect ? '✅ 答對了！Très bien !' : '❌ 再記一次！'} ${extraNote ? `<span class="small">(${esc(extraNote)})</span>` : ''}</div>
							<div class="feedback-fr">🇫🇷 ${esc(q.fr)} <button type="button" class="speak-btn" id="fbSpeakBtn" style="margin-left:6px;">🔊 再聽一次</button></div>
							${q.zh ? `<div class="small" style="margin-bottom:6px;">🇹🇼 ${esc(q.zh)}</div>` : ''}
							${q.tip ? `<div class="feedback-tip">💡 ${esc(q.tip)}</div>` : ''}
							<button type="button" class="btn btn-primary" id="nextQBtn">${idx + 1 < total ? '下一題 →' : '查看成果 →'}</button>
						</div>
					`;
					document.getElementById('fbSpeakBtn').addEventListener('click', () => VoiceEngine.speak(q.fr));
					document.getElementById('nextQBtn').addEventListener('click', () => { idx++; renderQuestion(); });
				};

				if (q.type === 'listen' || q.type === 'choice') {
					if (q.type === 'listen') {
						if (VoiceEngine.autoPlay) VoiceEngine.speak(q.fr);
						document.getElementById('replayListenBtn').addEventListener('click', () => VoiceEngine.speak(q.fr));
						document.getElementById('slowListenBtn').addEventListener('click', () => VoiceEngine.speak(q.fr, { rate: 0.7 }));
						document.getElementById('peekTextBtn').addEventListener('click', () => {
							document.getElementById('listenTranscript').classList.remove('hidden');
						});
					}
					let answered = false;
					container.querySelectorAll('.opt-btn').forEach(btn => {
						btn.addEventListener('click', () => {
							if (answered) return;
							answered = true;
							const picked = btn.dataset.opt;
							const isCorrect = picked === q.answer;
							container.querySelectorAll('.opt-btn').forEach(b => {
								b.disabled = true;
								if (b.dataset.opt === q.answer) b.classList.add('is-correct');
								else if (b === btn && !isCorrect) b.classList.add('is-wrong');
							});
							const tr = document.getElementById('listenTranscript');
							if (tr) tr.classList.remove('hidden');
							showResult(isCorrect);
						});
					});
				} else if (q.type === 'order') {
					const chosen = [];
					const zone = document.getElementById('orderZone');
					const bank = document.getElementById('orderBank');
					const fb = document.getElementById('quizFeedbackArea');
					const checkBtn = document.getElementById('checkOrderBtn');
					const resetBtn = document.getElementById('resetOrderBtn');
					const revealBtn = document.getElementById('revealOrderBtn');
					let locked = false;
					let attempts = 0;

					const clearRetryHint = () => {
						if (!locked && fb) fb.innerHTML = '';
					};

					const lockOrderControls = () => {
						locked = true;
						if (checkBtn) checkBtn.disabled = true;
						if (resetBtn) resetBtn.disabled = true;
						if (revealBtn) revealBtn.disabled = true;
					};

					const renderOrder = () => {
						if (!chosen.length) {
							zone.innerHTML = '<span class="muted small">點擊下方單字依序排成法文句子…</span>';
						} else {
							zone.innerHTML = chosen.map((item, pos) => `
								<button type="button" class="word-chip in-answer" data-pos="${pos}">${esc(item.word)}</button>
							`).join('');
							zone.querySelectorAll('.in-answer').forEach(b => {
								b.addEventListener('click', () => {
									if (locked) return;
									const removed = chosen.splice(Number(b.dataset.pos), 1)[0];
									const orig = bank.querySelector(`[data-widx="${removed.widx}"]`);
									if (orig) orig.classList.remove('used');
									clearRetryHint();
									renderOrder();
								});
							});
						}
					};

					bank.querySelectorAll('.word-chip').forEach(chip => {
						chip.addEventListener('click', () => {
							if (locked || chip.classList.contains('used')) return;
							chip.classList.add('used');
							chosen.push({ widx: chip.dataset.widx, word: chip.dataset.word });
							clearRetryHint();
							renderOrder();
						});
					});

					resetBtn.addEventListener('click', () => {
						if (locked) return;
						chosen.length = 0;
						bank.querySelectorAll('.word-chip').forEach(c => c.classList.remove('used'));
						clearRetryHint();
						renderOrder();
					});

					checkBtn.addEventListener('click', () => {
						if (locked) return;
						if (!chosen.length) {
							fb.innerHTML = '<div class="feedback-box bad"><div class="feedback-title">請先點選下方單字拼出句子。</div></div>';
							return;
						}
						const built = chosen.map(c => c.word).join(' ');
						const isCorrect = normExact(built) === normExact(q.answer);
						if (isCorrect) {
							lockOrderControls();
							showResult(true, attempts > 0 ? `第 ${attempts + 1} 次拼對` : '');
						} else {
							attempts++;
							const missing = Math.max(0, (q.words ? q.words.length : 0) - chosen.length);
							const hintMsg = missing > 0
								? `還少了 ${missing} 個單字喔！可以繼續點下方單字，或點上面單字退回重排。`
								: `順序還不太對（已嘗試 ${attempts} 次）— 點上方單字可個別退回，或按「重排」再試一次！`;
							fb.innerHTML = `
								<div class="feedback-box bad">
									<div class="feedback-title">❌ ${esc(hintMsg)}</div>
									<div class="small muted">想直接看正解可點「看答案」。</div>
								</div>
							`;
						}
					});

					revealBtn.addEventListener('click', () => {
						if (locked) return;
						lockOrderControls();
						showResult(false, '查看正解');
					});
				} else if (q.type === 'dictation') {
					if (VoiceEngine.autoPlay) VoiceEngine.speak(q.fr);
					const inp = document.getElementById('dictInput');
					document.getElementById('playDictBtn').addEventListener('click', () => VoiceEngine.speak(q.fr));
					document.getElementById('slowDictBtn').addEventListener('click', () => VoiceEngine.speak(q.fr, { rate: 0.7 }));
					document.querySelectorAll('#dictAccents .accent-key').forEach(k => {
						k.addEventListener('click', () => insertAtCursor(inp, k.dataset.ch));
					});
					let locked = false;
					const submitDict = () => {
						if (locked) return;
						const val = inp.value.trim();
						if (!val) return;
						locked = true;
						inp.disabled = true;
						const accepted = [q.answer, ...(q.accepted || [])];
						const exactOk = accepted.some(a => normExact(a) === normExact(val));
						const noAccentOk = !exactOk && accepted.some(a => stripAccents(a) === stripAccents(val));
						showResult(exactOk || noAccentOk, noAccentOk ? '拼字正確，但請留意重音符號！' : '');
					};
					document.getElementById('checkDictBtn').addEventListener('click', submitDict);
					inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitDict(); });
					inp.focus();
				}
			};

			renderQuestion();
		},

		// ---------------- TAB 2: DELF B1 EXAM STUDIO ----------------
		renderExamStudio() {
			const box = document.getElementById('examContent');
			const exam = window.DELF_B1_EXAM;
			if (!exam) return;

			if (this.activeExamSubtab === 'reading') {
				const list = exam.reading;
				const current = list.find(r => r.id === this.selectedReadingId) || list[0];
				this.selectedReadingId = current.id;

				box.innerHTML = `
					<div class="exam-layout">
						<div class="exam-sidebar">
							${list.map(r => `
								<button type="button" class="exam-item-btn ${r.id === current.id ? 'active' : ''}" data-rid="${r.id}">
									<span class="exam-item-tag">${esc(r.tag)}</span>
									<span class="exam-item-title">${esc(r.title)}</span>
								</button>
							`).join('')}
						</div>
						<div class="card">
							<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
								<div>
									<span class="level-tag lv-b1">${esc(current.tag)}</span>
									<h2 style="margin:6px 0 0;color:var(--navy);font-size:1.22rem;">${esc(current.title)}</h2>
								</div>
								<button type="button" class="btn btn-secondary btn-sm" id="speakPassageBtn">🔊 朗讀全文（練聽力）</button>
							</div>
							<div class="passage-text">${esc(current.text)}</div>
							<details style="margin-bottom:14px;">
								<summary style="cursor:pointer;font-weight:700;color:var(--navy);">🔑 展開本篇關鍵字彙（${current.vocab.length} 個）</summary>
								<div class="vocab-chips">
									${current.vocab.map(v => `<span class="vocab-chip"><strong>${esc(v.fr)}</strong> — ${esc(v.zh)}</span>`).join('')}
								</div>
							</details>
							<h3 style="margin:12px 0 10px;color:var(--navy);font-size:1rem;">📝 閱讀理解測驗（DELF B1 題型）</h3>
							<div id="readingQuestions">
								${current.questions.map((q, qi) => `
									<div style="margin-bottom:16px;padding-bottom:14px;border-bottom:1px dashed var(--border);" data-rqi="${qi}">
										<p style="font-weight:700;margin:0 0 8px;">${qi + 1}. ${esc(q.q)}</p>
										<div class="options-stack">
											${q.options.map(opt => `<button type="button" class="opt-btn" data-ropt="${esc(opt)}">${esc(opt)}</button>`).join('')}
										</div>
										<div class="reading-fb small" style="margin-top:8px;"></div>
									</div>
								`).join('')}
							</div>
						</div>
					</div>
				`;

				box.querySelectorAll('[data-rid]').forEach(b => {
					b.addEventListener('click', () => { this.selectedReadingId = b.dataset.rid; this.renderExamStudio(); });
				});
				document.getElementById('speakPassageBtn').addEventListener('click', () => VoiceEngine.speak(current.text));
				box.querySelectorAll('[data-rqi]').forEach(qDiv => {
					const qi = Number(qDiv.dataset.rqi);
					const qObj = current.questions[qi];
					const fb = qDiv.querySelector('.reading-fb');
					qDiv.querySelectorAll('.opt-btn').forEach(btn => {
						btn.addEventListener('click', () => {
							const ok = btn.dataset.ropt === qObj.answer;
							qDiv.querySelectorAll('.opt-btn').forEach(b => {
								b.disabled = true;
								if (b.dataset.ropt === qObj.answer) b.classList.add('is-correct');
								else if (b === btn && !ok) b.classList.add('is-wrong');
							});
							fb.innerHTML = `<span style="color:${ok ? 'var(--green)' : 'var(--red)'};font-weight:700;">${ok ? '✅ 正確！' : '❌ 答案不同：'}</span> ${esc(qObj.tip)}`;
							Storage.touchStreak(ok);
							this.updateHeaderStats();
						});
					});
				});
			} else if (this.activeExamSubtab === 'writing') {
				const list = exam.writing;
				const current = list.find(w => w.id === this.selectedWritingId) || list[0];
				this.selectedWritingId = current.id;
				const savedDraft = (Storage.state.writingDrafts[current.id] && Storage.state.writingDrafts[current.id].text) || '';

				box.innerHTML = `
					<div class="exam-layout">
						<div class="exam-sidebar">
							${list.map(w => `
								<button type="button" class="exam-item-btn ${w.id === current.id ? 'active' : ''}" data-wid="${w.id}">
									<span class="exam-item-tag">${esc(w.type)}</span>
									<span class="exam-item-title">${esc(w.title)}</span>
								</button>
							`).join('')}
						</div>
						<div class="card">
							<span class="level-tag lv-b1">${esc(current.type)}</span>
							<h2 style="margin:6px 0 8px;color:var(--navy);font-size:1.2rem;">${esc(current.title)}</h2>
							<div class="passage-text" style="margin-bottom:8px;"><strong>Sujet :</strong> ${esc(current.prompt)}</div>
							<p class="muted small" style="margin:0 0 12px;">🇹🇼 ${esc(current.promptZh)}</p>

							<details style="margin-bottom:12px;" open>
								<summary style="cursor:pointer;font-weight:700;color:var(--navy);">✅ 得分必備要點（Checklist）</summary>
								<ul class="checker-list">
									${current.checklist.map(c => `<li>${esc(c)}</li>`).join('')}
								</ul>
							</details>

							<div class="small" style="font-weight:700;color:var(--navy);">⚡ 一鍵插入 B1 邏輯連接詞：</div>
							<div class="connector-bar" id="writingConnectors">
								${exam.writingTools.connectors.map(c => `<button type="button" class="connector-chip" data-ins="${esc(c.label)}" title="${esc(c.zh)}">${esc(c.label)}</button>`).join('')}
							</div>
							<div class="mini-accent-bar" id="writingAccents">
								${exam.writingTools.accents.map(ch => `<button type="button" class="accent-key" data-ch="${esc(ch)}">${esc(ch)}</button>`).join('')}
							</div>

							<div class="word-meter">
								<span>目前字數：<strong id="writingWordCount">0</strong> mots（目標：${current.targetMin}–${current.targetMax} mots）</span>
								<span id="writingWordStatus" class="small muted"></span>
							</div>
							<div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill" id="writingWordBar" style="width:0%"></div></div>

							<textarea class="writing-textarea" id="writingTextarea" placeholder="在這裡用法文作答（會自動存檔）...">${esc(savedDraft)}</textarea>

							<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
								<button type="button" class="btn btn-primary" id="runWritingCheckBtn">🔍 即時 B1 結構健檢</button>
								<button type="button" class="btn btn-secondary" id="speakMyEssayBtn">🔊 朗讀我寫的文章</button>
								<button type="button" class="btn btn-ghost" id="toggleModelEssayBtn">🌟 看高分範文對照</button>
							</div>

							<div id="writingCheckOutput"></div>
							<div id="modelEssayBox" class="hidden" style="margin-top:16px;">
								<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
									<h3 style="margin:0;color:var(--navy);font-size:1rem;">🌟 DELF B1 高分範文對照</h3>
									<button type="button" class="speak-btn" id="speakModelBtn">🔊 朗讀範文</button>
								</div>
								<div class="passage-text">${esc(current.modelEssay)}</div>
								<p class="small muted">${esc(current.modelZh)}</p>
							</div>
						</div>
					</div>
				`;

				box.querySelectorAll('[data-wid]').forEach(b => {
					b.addEventListener('click', () => { this.selectedWritingId = b.dataset.wid; this.renderExamStudio(); });
				});

				const ta = document.getElementById('writingTextarea');
				const wcEl = document.getElementById('writingWordCount');
				const wsEl = document.getElementById('writingWordStatus');
				const wbEl = document.getElementById('writingWordBar');

				const refreshWordMeter = () => {
					const cnt = countFrenchWords(ta.value);
					wcEl.textContent = String(cnt);
					const pct = Math.min(100, Math.round((cnt / current.targetMin) * 100));
					wbEl.style.width = `${pct}%`;
					if (cnt === 0) { wsEl.textContent = '開始寫作吧！'; wbEl.style.background = 'var(--navy)'; }
					else if (cnt < current.targetMin) { wsEl.textContent = `還差 ${current.targetMin - cnt} 字達 B1 最低門檻`; wbEl.style.background = 'var(--gold)'; }
					else if (cnt <= 220) { wsEl.textContent = '✅ 字數達到 DELF B1 黃金區間！'; wbEl.style.background = 'var(--green)'; }
					else { wsEl.textContent = '✨ 字數充足，記得檢查文法精準度！'; wbEl.style.background = 'var(--navy)'; }
				};
				refreshWordMeter();

				let saveTimer = null;
				ta.addEventListener('input', () => {
					refreshWordMeter();
					clearTimeout(saveTimer);
					saveTimer = setTimeout(() => Storage.saveWritingDraft(current.id, ta.value), 500);
				});

				box.querySelectorAll('#writingConnectors .connector-chip').forEach(c => {
					c.addEventListener('click', () => insertAtCursor(ta, c.dataset.ins + (c.dataset.ins.endsWith(' ') ? '' : ' ')));
				});
				box.querySelectorAll('#writingAccents .accent-key').forEach(k => {
					k.addEventListener('click', () => insertAtCursor(ta, k.dataset.ch));
				});

				document.getElementById('speakMyEssayBtn').addEventListener('click', () => {
					if (!ta.value.trim()) { this.toast('請先輸入法文內容再朗讀喔！'); return; }
					VoiceEngine.speak(ta.value);
				});

				document.getElementById('toggleModelEssayBtn').addEventListener('click', () => {
					document.getElementById('modelEssayBox').classList.toggle('hidden');
				});
				document.getElementById('speakModelBtn').addEventListener('click', () => VoiceEngine.speak(current.modelEssay));

				document.getElementById('runWritingCheckBtn').addEventListener('click', () => {
					const txt = ta.value.trim();
					const low = txt.toLowerCase();
					const words = countFrenchWords(txt);
					const paras = txt.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;

					const connPatterns = ["tout d'abord", 'en effet', 'de plus', 'en outre', 'cependant', 'pourtant', 'en revanche', 'par conséquent', 'donc', 'malgré', 'en conclusion', 'par exemple', "d'un côté"];
					const usedConn = connPatterns.filter(c => low.includes(c));
					const hasOpinion = /(à mon avis|selon moi|je pense que|je crois que|je suis convaincu|personnellement)/i.test(txt);
					const hasAdvanced = /(bien que|il faut que|je voudrais|je souhaiterais|pourriez-vous|il faudrait|à ta place|qui |que |dont )/i.test(txt);

					const tips = [];
					tips.push(words >= current.targetMin
						? `✅ 字數達標（${words} 字 ≥ ${current.targetMin} 字）`
						: `⚠️ 字數不足：目前 ${words} 字，DELF B1 規定至少 ${current.targetMin} 字（建議補上具體例子或建議）`);
					tips.push(paras >= 3
						? `✅ 段落分明（共 ${paras} 段），版面清楚好讀`
						: `💡 建議空行分成 3–4 段（開場 → 論點／建議 → 結語），考官更容易給結構分`);
					tips.push(usedConn.length >= 3
						? `✅ 邏輯連接詞豐富（已用到 ${usedConn.length} 個：${usedConn.slice(0, 5).join(', ')}）`
						: `💡 目前偵測到 ${usedConn.length} 個邏輯連接詞，建議至少使用 3 個（如 Tout d'abord / Cependant / En conclusion）`);
					tips.push(hasOpinion
						? `✅ 有明確表達個人觀點`
						: `💡 建議加入清楚的立場表達（如 À mon avis / Selon moi / Je pense que）`);
					tips.push(hasAdvanced
						? `✅ 有運用到條件式／虛擬式／關係代名詞等 B1 加分句型！`
						: `💡 試著加一句條件式（il faudrait / pourriez-vous）或虛擬式（il faut que / bien que）拉高文法分！`);

					document.getElementById('writingCheckOutput').innerHTML = `
						<div class="checker-report">
							<strong>🔍 即時 DELF B1 寫作結構診斷：</strong>
							<ul class="checker-list">${tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
						</div>
					`;
				});
			} else {
				// SPEAKING
				const list = exam.speaking;
				const current = list.find(s => s.id === this.selectedSpeakingId) || list[0];
				this.selectedSpeakingId = current.id;

				box.innerHTML = `
					<div class="exam-layout">
						<div class="exam-sidebar">
							${list.map(s => `
								<button type="button" class="exam-item-btn ${s.id === current.id ? 'active' : ''}" data-sid="${s.id}">
									<span class="exam-item-tag">${esc(s.part)}</span>
									<span class="exam-item-title">${esc(s.title)}</span>
								</button>
							`).join('')}
						</div>
						<div class="card">
							<span class="level-tag lv-b1">${esc(current.part)}</span>
							<h2 style="margin:6px 0 8px;color:var(--navy);font-size:1.2rem;">${esc(current.title)}</h2>
							<div class="passage-text" style="margin-bottom:8px;">
								${esc(current.prompt)}
								<div style="margin-top:8px;"><button type="button" class="speak-btn" id="speakSpPromptBtn">🔊 聽考官提問</button></div>
							</div>
							<p class="muted small" style="margin:0 0 14px;">🇹🇼 ${esc(current.promptZh)}</p>

							<h3 style="margin:0 0 6px;color:var(--navy);font-size:0.98rem;">🧭 答題步驟骨架</h3>
							<ul class="checker-list" style="margin-bottom:14px;">
								${current.outline.map(o => `<li>${esc(o)}</li>`).join('')}
							</ul>

							<h3 style="margin:0 0 6px;color:var(--navy);font-size:0.98rem;">🔑 必背萬用開口句（點擊聽發音）</h3>
							<div class="vocab-chips">
								${current.keyPhrases.map((kp, i) => `<button type="button" class="connector-chip" data-spk-kp="${i}">🔊 ${esc(kp)}</button>`).join('')}
							</div>

							<div style="margin-top:14px;">
								<button type="button" class="btn btn-primary btn-sm" id="toggleSpModelBtn">🎙️ 展開範答與跟讀（Shadowing）</button>
							</div>
							<div id="spModelBox" class="hidden" style="margin-top:12px;">
								<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
									<button type="button" class="btn btn-secondary btn-sm" id="playSpModelBtn">🔊 正常語速跟讀</button>
									<button type="button" class="btn btn-ghost btn-sm" id="slowSpModelBtn">🐢 慢速 0.75x 跟讀</button>
								</div>
								<div class="passage-text">${esc(current.modelAnswer)}</div>
							</div>
						</div>
					</div>
				`;

				box.querySelectorAll('[data-sid]').forEach(b => {
					b.addEventListener('click', () => { this.selectedSpeakingId = b.dataset.sid; this.renderExamStudio(); });
				});
				document.getElementById('speakSpPromptBtn').addEventListener('click', () => VoiceEngine.speak(current.prompt));
				box.querySelectorAll('[data-spk-kp]').forEach(b => {
					b.addEventListener('click', () => VoiceEngine.speak(current.keyPhrases[Number(b.dataset.spkKp)]));
				});
				document.getElementById('toggleSpModelBtn').addEventListener('click', () => {
					document.getElementById('spModelBox').classList.toggle('hidden');
				});
				document.getElementById('playSpModelBtn').addEventListener('click', () => VoiceEngine.speak(current.modelAnswer));
				document.getElementById('slowSpModelBtn').addEventListener('click', () => VoiceEngine.speak(current.modelAnswer, { rate: 0.75 }));
			}
		},

		// ---------------- TAB 3: PERSONAL PHRASEBOOK ----------------
		bindPhraseComposer() {
			const frInput = document.getElementById('newPhraseFr');
			const accentBar = document.getElementById('phraseAccentBar');
			const accents = (window.DELF_B1_EXAM && window.DELF_B1_EXAM.writingTools.accents) || ['à','é','è','ê','ç','ô','ù','œ'];
			accentBar.innerHTML = accents.slice(0, 14).map(ch => `<button type="button" class="accent-key" data-ch="${esc(ch)}">${esc(ch)}</button>`).join('');
			accentBar.querySelectorAll('.accent-key').forEach(k => {
				k.addEventListener('click', () => insertAtCursor(frInput, k.dataset.ch));
			});

			document.getElementById('addPhraseForm').addEventListener('submit', (e) => {
				e.preventDefault();
				const fr = frInput.value.trim();
				const zh = document.getElementById('newPhraseZh').value.trim();
				const tag = document.getElementById('newPhraseTag').value.trim() || '個人筆記';
				const note = document.getElementById('newPhraseNote').value.trim();
				if (!fr || !zh) return;
				Storage.addPhrase({ fr, zh, tag, note });
				frInput.value = '';
				document.getElementById('newPhraseZh').value = '';
				document.getElementById('newPhraseNote').value = '';
				this.toast('✅ 已新增到你的句型本！');
				this.updateHeaderStats();
				this.renderPhrasebook();
			});

			document.getElementById('bulkImportBtn').addEventListener('click', () => {
				const raw = document.getElementById('bulkPhraseInput').value;
				const tag = document.getElementById('bulkPhraseTag').value.trim() || '批次匯入';
				const res = Storage.bulkImportPhrases(raw, tag);
				if (res.added === 0 && res.updated === 0) {
					this.toast('⚠️ 沒偵測到有效格式，請用「法文 | 中文」或從 Excel 貼上');
					return;
				}
				document.getElementById('bulkPhraseInput').value = '';
				this.toast(`✅ 成功匯入 ${res.added} 句（更新 ${res.updated} 句）！`);
				this.updateHeaderStats();
				this.renderPhrasebook();
			});

			document.getElementById('exportBackupBtn').addEventListener('click', () => {
				const blob = new Blob([Storage.exportBackup()], { type: 'application/json;charset=utf-8' });
				const url = URL.createObjectURL(blob);
				const a = document.createElement('a');
				a.href = url;
				a.download = `cap_delf_b1_backup_${new Date().toISOString().slice(0, 10)}.json`;
				a.click();
				URL.revokeObjectURL(url);
				this.toast('💾 學習與句型備份檔已下載！');
			});

			document.getElementById('importBackupInput').addEventListener('change', (e) => {
				const file = e.target.files && e.target.files[0];
				if (!file) return;
				const reader = new FileReader();
				reader.onload = () => {
					try {
						Storage.importBackup(reader.result);
						this.updateHeaderStats();
						this.renderCurriculum();
						this.renderPhrasebook();
						this.renderSrsDashboard();
						this.toast('✅ 備份已成功還原！');
					} catch (err) {
						this.toast('❌ 備份檔格式錯誤：' + err.message);
					}
				};
				reader.readAsText(file, 'utf-8');
				e.target.value = '';
			});

			document.getElementById('phraseSearchInput').addEventListener('input', (e) => {
				this.phraseSearch = e.target.value.trim().toLowerCase();
				this.renderPhraseListOnly();
			});

			document.getElementById('startPhraseQuizBtn').addEventListener('click', () => this.startPhraseQuiz());
			document.getElementById('startFlashcardBtn').addEventListener('click', () => this.startFlashcards());
		},

		getFilteredPhrases() {
			const all = Storage.state.userPhrases || [];
			return all.filter(p => {
				if (this.phraseTagFilter !== 'all' && p.tag !== this.phraseTagFilter) return false;
				if (this.phraseSearch) {
					const hay = `${p.fr} ${p.zh} ${p.tag} ${p.note || ''}`.toLowerCase();
					if (!hay.includes(this.phraseSearch)) return false;
				}
				return true;
			});
		},

		renderPhrasebook() {
			const all = Storage.state.userPhrases || [];
			const tagCounts = {};
			all.forEach(p => { tagCounts[p.tag] = (tagCounts[p.tag] || 0) + 1; });

			const pills = document.getElementById('phraseTagPills');
			const tags = Object.keys(tagCounts);
			pills.innerHTML = `<button type="button" class="filter-pill ${this.phraseTagFilter === 'all' ? 'active' : ''}" data-tag="all">全部 (${all.length})</button>` +
				tags.map(t => `<button type="button" class="filter-pill ${this.phraseTagFilter === t ? 'active' : ''}" data-tag="${esc(t)}">${esc(t)} (${tagCounts[t]})</button>`).join('');

			pills.querySelectorAll('.filter-pill').forEach(b => {
				b.addEventListener('click', () => {
					this.phraseTagFilter = b.dataset.tag;
					this.renderPhrasebook();
				});
			});

			this.renderPhraseListOnly();
		},

		renderPhraseListOnly() {
			const listEl = document.getElementById('phraseList');
			const items = this.getFilteredPhrases();
			if (!items.length) {
				listEl.innerHTML = `<div class="card muted" style="grid-column:1/-1;text-align:center;">找不到符合條件的句型，試著換個關鍵字或在上方新增一句吧！</div>`;
				return;
			}
			listEl.innerHTML = items.map(p => `
				<div class="phrase-card" data-pid="${esc(p.id)}">
					<div>
						<div class="phrase-card-fr">${esc(p.fr)}</div>
						<div class="phrase-card-zh">${esc(p.zh)}</div>
						${p.note ? `<div class="phrase-card-note">💡 ${esc(p.note)}</div>` : ''}
					</div>
					<div class="phrase-card-foot">
						<span class="tag-badge">${esc(p.tag)}</span>
						<div class="phrase-card-btns">
							<button type="button" class="speak-btn" data-act="speak">🔊</button>
							<button type="button" class="btn btn-ghost btn-sm" data-act="edit" title="編輯">✏️</button>
							<button type="button" class="btn btn-danger btn-sm" data-act="del" title="刪除">🗑️</button>
						</div>
					</div>
				</div>
			`).join('');

			listEl.querySelectorAll('.phrase-card').forEach(card => {
				const id = card.dataset.pid;
				const item = (Storage.state.userPhrases || []).find(x => x.id === id);
				if (!item) return;

				card.querySelector('[data-act="speak"]').addEventListener('click', () => VoiceEngine.speak(item.fr));
				card.querySelector('[data-act="del"]').addEventListener('click', () => {
					if (!confirm(`確定刪除「${item.fr}」嗎？`)) return;
					Storage.deletePhrase(id);
					this.updateHeaderStats();
					this.renderPhrasebook();
					this.toast('🗑️ 已刪除句型');
				});
				card.querySelector('[data-act="edit"]').addEventListener('click', () => {
					const newFr = prompt('修改法文句子：', item.fr);
					if (newFr === null) return;
					const newZh = prompt('修改中文意思：', item.zh);
					if (newZh === null) return;
					const newTag = prompt('修改分類標籤：', item.tag);
					Storage.updatePhrase(id, { fr: newFr, zh: newZh, tag: newTag || item.tag });
					this.renderPhrasebook();
					this.toast('✅ 已更新句型');
				});
			});
		},

		// Build smart realistic questions from user's own phrasebook (NO "Oui / Au revoir" junk!)
		startPhraseQuiz() {
			const pool = this.getFilteredPhrases();
			const fullPool = Storage.state.userPhrases || [];
			if (pool.length < 4 && fullPool.length < 4) {
				this.toast('⚠️ 至少需要 4 個句型才能產生選擇測驗喔！');
				return;
			}
			const picked = shuffle(pool).slice(0, 10);
			const distractorSource = pool.length >= 6 ? pool : fullPool;

			const questions = picked.map((p, i) => {
				const others = shuffle(distractorSource.filter(o => o.id !== p.id)).slice(0, 3);
				// Alternate between Blind Listening (zh options) and Meaning-to-French Choice (fr options)
				if (i % 2 === 0) {
					return {
						type: 'listen',
						prompt: '聽法文發音，選出正確的中文意思：',
						fr: p.fr,
						zh: p.zh,
						options: [p.zh, ...others.map(o => o.zh)],
						answer: p.zh,
						tip: p.note || `分類：${p.tag}`
					};
				}
				return {
					type: 'choice',
					prompt: `「${p.zh}」最道地的法文表達是哪一句？`,
					fr: p.fr,
					zh: p.zh,
					options: [p.fr, ...others.map(o => o.fr)],
					answer: p.fr,
					tip: p.note || `分類：${p.tag}`
				};
			});

			document.getElementById('phrasesMainView').classList.add('hidden');
			const practiceEl = document.getElementById('phrasesPracticeView');
			practiceEl.classList.remove('hidden');

			this.runQuizSession({
				container: practiceEl,
				title: `⭐ 個人句型本實戰（${this.phraseTagFilter === 'all' ? '全部' : this.phraseTagFilter}）`,
				questions,
				onExit: () => {
					practiceEl.classList.add('hidden');
					document.getElementById('phrasesMainView').classList.remove('hidden');
				}
			});
		},

		startFlashcards() {
			const items = shuffle(this.getFilteredPhrases());
			if (!items.length) { this.toast('目前沒有句型可以翻卡喔！'); return; }

			document.getElementById('phrasesMainView').classList.add('hidden');
			const el = document.getElementById('phrasesPracticeView');
			el.classList.remove('hidden');

			let idx = 0;
			let flipped = false;

			const renderCard = () => {
				const p = items[idx];
				if (VoiceEngine.autoPlay && !flipped) VoiceEngine.speak(p.fr);
				el.innerHTML = `
					<div class="workspace-header">
						<button type="button" class="btn btn-ghost" id="exitFcBtn">← 返回句型本</button>
						<span class="muted small">翻卡背誦：${idx + 1} / ${items.length}</span>
					</div>
					<div class="flashcard" id="fcCard">
						<span class="tag-badge">${esc(p.tag)}</span>
						<div class="flashcard-main">${esc(p.fr)}</div>
						${flipped ? `
							<div class="flashcard-sub">${esc(p.zh)}</div>
							${p.note ? `<div class="small muted">💡 ${esc(p.note)}</div>` : ''}
						` : `<div class="muted small">👆 點擊卡片翻面看中文意思</div>`}
						<button type="button" class="speak-btn" id="fcSpeakBtn">🔊 聽法文發音</button>
					</div>
					<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
						<button type="button" class="btn btn-danger" id="fcHardBtn">😵 還不熟（加入錯題複習）</button>
						<button type="button" class="btn btn-primary" id="fcGoodBtn">✅ 記住了（下一張 →）</button>
					</div>
				`;

				document.getElementById('exitFcBtn').addEventListener('click', () => {
					VoiceEngine.stop();
					el.classList.add('hidden');
					document.getElementById('phrasesMainView').classList.remove('hidden');
				});
				document.getElementById('fcSpeakBtn').addEventListener('click', (e) => {
					e.stopPropagation();
					VoiceEngine.speak(p.fr);
				});
				document.getElementById('fcCard').addEventListener('click', () => {
					flipped = !flipped;
					renderCard();
				});
				const advance = (remembered) => {
					Storage.recordSrsResult({ fr: p.fr, zh: p.zh, tip: p.note || p.tag }, remembered);
					Storage.touchStreak(remembered);
					this.updateHeaderStats();
					idx = (idx + 1) % items.length;
					flipped = false;
					renderCard();
				};
				document.getElementById('fcHardBtn').addEventListener('click', () => advance(false));
				document.getElementById('fcGoodBtn').addEventListener('click', () => advance(true));
			};
			renderCard();
		},

		// ---------------- TAB 4: SRS REVIEW ----------------
		renderSrsDashboard() {
			this.updateHeaderStats();
			const stats = Storage.getAllSrsStats();
			const dueItems = Storage.getDueSrsItems(30);
			const allSrs = Object.values(Storage.state.srs || {}).sort((a, b) => a.level - b.level);

			const dash = document.getElementById('srsDashboard');
			dash.innerHTML = `
				<div class="srs-stats-grid">
					<div class="srs-stat-box">
						<div class="srs-stat-num" style="color:var(--red);">${stats.due}</div>
						<div class="srs-stat-label">今日待複習（遺忘曲線到期）</div>
					</div>
					<div class="srs-stat-box">
						<div class="srs-stat-num">${stats.learning}</div>
						<div class="srs-stat-label">記憶鞏固中</div>
					</div>
					<div class="srs-stat-box">
						<div class="srs-stat-num" style="color:var(--green);">${stats.mastered}</div>
						<div class="srs-stat-label">已精熟（間隔 ≥ 7 天）</div>
					</div>
				</div>

				<div class="card" style="text-align:center;margin-bottom:16px;">
					<h2 style="margin:0 0 6px;color:var(--navy);">🔄 智慧間隔重複（SRS）</h2>
					<p class="muted small" style="margin:0 0 14px;">你在單元練習、句型本或翻卡做錯的句子會立刻排入今日複習；連續答對會自動拉長複習間隔（1天 → 3天 → 7天 → 14天 → 30天）。</p>
					${dueItems.length > 0
						? `<button type="button" class="btn btn-primary" id="launchSrsBtn">🚀 開始複習到期題目（${Math.min(dueItems.length, 10)} 題）</button>`
						: `<p style="color:var(--green);font-weight:700;margin:0;">🎉 太棒了！目前沒有到期的複習題，去挑戰下一個單元或練 DELF B1 考科吧！</p>`
					}
				</div>

				${allSrs.length ? `
					<div class="card">
						<h3 style="margin:0 0 10px;color:var(--navy);font-size:1rem;">📋 記憶追蹤清單（共 ${allSrs.length} 句）</h3>
						<div class="phrase-list">
							${allSrs.slice(0, 30).map(it => {
								const isDue = it.nextDue <= Date.now();
								return `
									<div class="phrase-card">
										<div>
											<div class="phrase-card-fr">${esc(it.fr)}</div>
											<div class="phrase-card-zh">${esc(it.zh)}</div>
										</div>
										<div class="phrase-card-foot">
											<span class="tag-badge">熟練 Lv.${it.level}/5 ${isDue ? '・待複習' : ''}</span>
											<button type="button" class="speak-btn" data-srs-fr="${esc(it.fr)}">🔊</button>
										</div>
									</div>
								`;
							}).join('')}
						</div>
					</div>
				` : ''}
			`;

			const launchBtn = document.getElementById('launchSrsBtn');
			if (launchBtn) launchBtn.addEventListener('click', () => this.startSrsSession());
			dash.querySelectorAll('[data-srs-fr]').forEach(b => {
				b.addEventListener('click', () => VoiceEngine.speak(b.dataset.srsFr));
			});
		},

		startSrsSession() {
			const due = Storage.getDueSrsItems(10);
			if (!due.length) { this.toast('目前沒有到期的複習題喔！'); return; }

			// Build distractor pool from all SRS + user phrases + curriculum examples
			const pool = [
				...Object.values(Storage.state.srs || {}),
				...(Storage.state.userPhrases || []),
				...ALL_UNITS.flatMap(u => u.lesson.examples)
			];

			const questions = due.map((item, i) => {
				const others = shuffle(pool.filter(p => p.fr && p.fr.toLowerCase() !== item.fr.toLowerCase() && p.zh)).slice(0, 3);
				if (i % 2 === 0 && others.length >= 3) {
					return {
						type: 'listen',
						prompt: '【間隔複習・聽力】聽發音選出正確中文意思：',
						fr: item.fr,
						zh: item.zh,
						options: [item.zh, ...others.map(o => o.zh)],
						answer: item.zh,
						tip: item.tip || '記得大聲跟讀加深記憶！'
					};
				}
				return {
					type: 'dictation',
					prompt: `【間隔複習・聽寫】「${item.zh}」`,
					fr: item.fr,
					zh: item.zh,
					answer: item.fr,
					tip: item.tip || '留意動詞變化與法文重音符號。'
				};
			});

			document.getElementById('srsDashboard').classList.add('hidden');
			const view = document.getElementById('srsSessionView');
			view.classList.remove('hidden');

			this.runQuizSession({
				container: view,
				title: '🔄 遺忘曲線間隔複習',
				questions,
				onExit: () => {
					view.classList.add('hidden');
					document.getElementById('srsDashboard').classList.remove('hidden');
					this.renderSrsDashboard();
				}
			});
		}
	};

	document.addEventListener('DOMContentLoaded', () => App.init());
})();
