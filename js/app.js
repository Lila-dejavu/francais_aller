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
		activeExamSubtab: 'listening',
		selectedListeningId: 'l1',
		selectedReadingId: 'r1',
		selectedWritingId: 'w1',
		selectedSpeakingId: 's1',
		selectedRescueId: 'rk1',
		phraseTagFilter: 'all',
		phraseSearch: '',
		_toastTimer: null,
		_examTimers: {},
		_rescueInterval: null,
		_activeSpeechRec: null,

		init() {
			Storage.load();
			VoiceEngine.init(Storage.state.settings);

			this.bindTopbar();
			this.bindPhraseComposer();
			this.bindEditModal();
			this.updateHeaderStats();
			this.renderCurriculum();
			this.renderExamStudio();
			this.renderPhrasebook();
			this.renderSrsDashboard();
		},

		clearExamTimers() {
			Object.keys(this._examTimers).forEach(k => {
				clearInterval(this._examTimers[k]);
				delete this._examTimers[k];
			});
			if (this._rescueInterval) {
				clearInterval(this._rescueInterval);
				this._rescueInterval = null;
			}
			if (this._activeSpeechRec) {
				try { this._activeSpeechRec.stop(); } catch (e) {}
				this._activeSpeechRec = null;
			}
		},

		triggerBackupDownload() {
			const blob = new Blob([Storage.exportBackup()], { type: 'application/json;charset=utf-8' });
			const url = URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = `cap_delf_b1_backup_${new Date().toISOString().slice(0, 10)}.json`;
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
			setTimeout(() => URL.revokeObjectURL(url), 500);
			this.renderBackupBanner();
			this.toast('💾 學習與句型備份檔已下載！');
		},

		handleBackupFileRestore(file) {
			if (!file) return;
			const reader = new FileReader();
			reader.onload = () => {
				try {
					Storage.importBackup(reader.result);
					this.updateHeaderStats();
					this.renderCurriculum();
					this.renderExamStudio();
					this.renderPhrasebook();
					this.renderSrsDashboard();
					this.toast('✅ 備份已成功還原！');
				} catch (err) {
					this.toast('❌ 備份檔格式錯誤：' + err.message);
				}
			};
			reader.readAsText(file, 'utf-8');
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
					this.clearExamTimers();
					this.activeExamSubtab = btn.dataset.subtab;
					document.querySelectorAll('#examSubtabBar .subtab-btn').forEach(b => b.classList.toggle('active', b === btn));
					this.renderExamStudio();
				});
			});
		},

		switchTab(tabId) {
			VoiceEngine.stop();
			this.clearExamTimers();
			this.activeTab = tabId;
			document.querySelectorAll('#mainNav .nav-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
			document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tabId}`));

			if (tabId === 'curriculum') {
				document.getElementById('unitWorkspace').classList.add('hidden');
				document.getElementById('curriculumOverview').classList.remove('hidden');
				this.renderCurriculum();
			} else if (tabId === 'exam') {
				document.querySelectorAll('#examSubtabBar .subtab-btn').forEach(b => b.classList.toggle('active', b.dataset.subtab === this.activeExamSubtab));
				this.renderExamStudio();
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

		renderBackupBanner() {
			const bar = document.getElementById('backupReminderBar');
			if (!bar) return;
			const last = Storage.state.lastBackupAt
				? `上次備份：${new Date(Storage.state.lastBackupAt).toLocaleDateString('zh-TW')}`
				: '尚未匯出備份';
			bar.innerHTML = `
				<div>
					<strong>💾 本機儲存提醒：</strong>你的學習進度與句型本僅存在目前瀏覽器，換裝置或清資料會遺失，建議定期匯出 JSON 備份（<span class="muted">${esc(last)}</span>）。
				</div>
				<div class="backup-notice-actions">
					<button type="button" class="btn btn-secondary btn-sm" id="homeExportBackupBtn">💾 匯出備份</button>
					<label class="btn btn-ghost btn-sm file-label">
						📂 還原備份
						<input type="file" id="homeImportBackupInput" accept=".json" hidden>
					</label>
				</div>
			`;
			document.getElementById('homeExportBackupBtn').addEventListener('click', () => this.triggerBackupDownload());
			document.getElementById('homeImportBackupInput').addEventListener('change', (e) => {
				this.handleBackupFileRestore(e.target.files && e.target.files[0]);
				e.target.value = '';
			});
		},

		// ---------------- TAB 1: PROGRESSIVE CURRICULUM ----------------
		renderCurriculum() {
			this.updateHeaderStats();
			this.renderBackupBanner();
			const completed = Storage.state.completedUnits || {};
			const nextUnit = ALL_UNITS.find(u => !completed[u.id]) || ALL_UNITS[ALL_UNITS.length - 1];
			const dueCount = Storage.getAllSrsStats().due;
			const daily = Storage.getDailyState();
			const skills = Storage.state.skills || { listening: 0, speaking: 0, reading: 0, writing: 0 };

			// Hero Recommendation Card
			const hero = document.getElementById('heroRecommendation');
			const doneSteps = [daily.dialogueDone, daily.speakingDone, daily.writingDone].filter(Boolean).length;
			hero.innerHTML = `
				<div>
					<div class="hero-kicker">今日固定實戰流程・已完成 ${doneSteps}/3 步（預計 10 分鐘）</div>
					<h2>今日主軸：第 ${nextUnit.num} 單元《${esc(nextUnit.title)}》</h2>
					<p>跟讀 1 段對話 → 限時說滿 1 分鐘 → 用本單元文法寫 3 句並自查（${esc(nextUnit.level)}）</p>
				</div>
				<div class="hero-actions">
					<button type="button" class="btn btn-primary" id="heroStartFlowBtn">🚀 開始今日流程</button>
					<button type="button" class="btn btn-secondary" id="heroStartUnitBtn">📖 直接進單元 ${nextUnit.num}</button>
					${dueCount > 0 ? `<button type="button" class="btn btn-secondary" id="heroStartSrsBtn">🔄 待複習 ${dueCount} 題</button>` : ''}
				</div>
			`;
			document.getElementById('heroStartFlowBtn').addEventListener('click', () => {
				if (!daily.dialogueDone) {
					this.openUnitLesson(nextUnit.id, { focusDialogue: true });
				} else if (!daily.speakingDone) {
					this.activeExamSubtab = 'rescue';
					this.switchTab('exam');
				} else {
					const el = document.getElementById('dailyWriteBox');
					if (el) { el.classList.remove('hidden'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
				}
			});
			document.getElementById('heroStartUnitBtn').addEventListener('click', () => this.openUnitLesson(nextUnit.id));
			const srsBtn = document.getElementById('heroStartSrsBtn');
			if (srsBtn) srsBtn.addEventListener('click', () => { this.switchTab('srs'); this.startSrsSession(); });

			// Daily 3-Step Routine + 4-Skill Progress Dashboard
			const dailySec = document.getElementById('dailyFlowSection');
			const skillMeta = [
				{ key: 'listening', icon: '🎧', label: '聽力', goal: 20 },
				{ key: 'speaking',  icon: '🗣️', label: '口說', goal: 15 },
				{ key: 'reading',   icon: '📰', label: '閱讀', goal: 12 },
				{ key: 'writing',   icon: '✍️', label: '寫作', goal: 12 }
			];
			const accents = (window.DELF_B1_EXAM && window.DELF_B1_EXAM.writingTools.accents) || ['à','é','è','ê','ç','ô','ù','œ'];
			dailySec.innerHTML = `
				<div class="daily-panel">
					<div class="daily-panel-head">
						<h3>📊 聽、說、讀、寫四項實戰進度</h3>
						<span class="muted small">單元完成：${Object.keys(completed).length} / ${ALL_UNITS.length}</span>
					</div>
					<div class="skills-grid">
						${skillMeta.map(s => {
							const val = skills[s.key] || 0;
							const pct = Math.min(100, Math.round((val / s.goal) * 100));
							return `
								<div class="skill-box">
									<div class="skill-box-top">
										<span>${s.icon} ${s.label}</span>
										<span>${val} 次</span>
									</div>
									<div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
								</div>
							`;
						}).join('')}
					</div>

					<div class="daily-panel-head" style="margin-top:4px;">
						<h3>🗓️ 今日三步驟練習（針對說寫加強）</h3>
						<span class="small" style="color:var(--navy);font-weight:700;">今日主題：${esc(nextUnit.title)}</span>
					</div>
					<div class="daily-steps-grid">
						<div class="daily-step-card ${daily.dialogueDone ? 'is-done' : ''}">
							<div>
								<div class="daily-step-title">${daily.dialogueDone ? '✅' : '①'} 跟讀 1 段生活對話</div>
								<p class="daily-step-desc">聽讀第 ${nextUnit.num} 單元的 6 句法文情境對話，大聲模仿語調。</p>
							</div>
							<button type="button" class="btn btn-secondary btn-sm" id="dailyStep1Btn">${daily.dialogueDone ? '再跟讀一次' : '🎧 前往跟讀對話'}</button>
						</div>
						<div class="daily-step-card ${daily.speakingDone ? 'is-done' : ''}">
							<div>
								<div class="daily-step-title">${daily.speakingDone ? '✅' : '②'} 限時開口說 1 分鐘</div>
								<p class="daily-step-desc">30 秒內開口、說滿 60 秒！卡住只用「卡住急救句」撐過去。</p>
							</div>
							<button type="button" class="btn btn-secondary btn-sm" id="dailyStep2Btn">${daily.speakingDone ? '再練一輪口說' : '🆘 進入限時口說'}</button>
						</div>
						<div class="daily-step-card ${daily.writingDone ? 'is-done' : ''}">
							<div>
								<div class="daily-step-title">${daily.writingDone ? '✅' : '③'} 用本單元文法寫 3 句</div>
								<p class="daily-step-desc">結合「${esc(nextUnit.frTitle)}」寫 3 句法文並用結構健檢自查。</p>
							</div>
							<button type="button" class="btn btn-secondary btn-sm" id="dailyStep3Btn">${daily.writingDone ? '檢視／修改 3 句' : '✍️ 展開 3 句寫作框'}</button>
						</div>
					</div>

					<div id="dailyWriteBox" class="hidden" style="margin-top:14px;padding-top:14px;border-top:1px dashed var(--border);">
						<div class="small" style="font-weight:700;color:var(--navy);margin-bottom:4px;">✍️ 今日文法造句（寫 3 句法文，每行一句）：</div>
						<div class="small muted" style="margin-bottom:8px;">文法提示：${esc(nextUnit.lesson.grammar.split('\n')[0])}</div>
						<div class="mini-accent-bar" id="dailyWriteAccents">
							${accents.slice(0, 14).map(ch => `<button type="button" class="accent-key" data-ch="${esc(ch)}">${esc(ch)}</button>`).join('')}
						</div>
						<textarea class="writing-textarea" id="dailyWriteTextarea" style="min-height:110px;" placeholder="例句 1：D'habitude, ...\n例句 2：...\n例句 3：...">${esc(daily.dailyWritingDraft || '')}</textarea>
						<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
							<button type="button" class="btn btn-primary btn-sm" id="checkDailyWriteBtn">🔍 結構健檢並完成步驟 ③</button>
							<button type="button" class="btn btn-secondary btn-sm" id="speakDailyWriteBtn">🔊 朗讀我寫的 3 句</button>
						</div>
						<div id="dailyWriteReport"></div>
					</div>
				</div>
			`;

			document.getElementById('dailyStep1Btn').addEventListener('click', () => this.openUnitLesson(nextUnit.id, { focusDialogue: true }));
			document.getElementById('dailyStep2Btn').addEventListener('click', () => {
				this.activeExamSubtab = 'rescue';
				this.switchTab('exam');
			});
			document.getElementById('dailyStep3Btn').addEventListener('click', () => {
				document.getElementById('dailyWriteBox').classList.toggle('hidden');
			});

			const dTa = document.getElementById('dailyWriteTextarea');
			dailySec.querySelectorAll('#dailyWriteAccents .accent-key').forEach(k => {
				k.addEventListener('click', () => insertAtCursor(dTa, k.dataset.ch));
			});
			dTa.addEventListener('input', () => {
				const d = Storage.getDailyState();
				d.dailyWritingDraft = dTa.value;
				Storage.save();
			});
			document.getElementById('speakDailyWriteBtn').addEventListener('click', () => {
				if (!dTa.value.trim()) { this.toast('請先寫下至少 1 句法文！'); return; }
				VoiceEngine.speak(dTa.value);
			});
			document.getElementById('checkDailyWriteBtn').addEventListener('click', () => {
				const raw = dTa.value.trim();
				const lines = raw.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
				const sentences = lines.length >= 3 ? lines : raw.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
				const words = countFrenchWords(raw);
				const hasPunct = /[.!?]/.test(raw);
				const hasConnector = /(parce que|mais|donc|cependant|d'habitude|souvent|parfois|puis|ensuite|alors|bien que|si |pour |car |de plus|en effet)/i.test(raw);
				const tips = [
					sentences.length >= 3
						? `✅ 已寫滿 ${sentences.length} 句（共 ${words} 個法文字）！`
						: `⚠️ 目前偵測到 ${sentences.length} 句，建議補滿 3 句（每行一句或以句號分隔）。`,
					hasPunct ? '✅ 有使用句點／標點符號收尾。' : '💡 記得每句法文句首大寫、句尾加句號或問號！',
					hasConnector ? '✅ 有用到時間副詞或邏輯連接詞，句子更自然！' : '💡 試著加一個頻率副詞或連接詞（d\'habitude / souvent / parce que / mais / donc）！'
				];
				document.getElementById('dailyWriteReport').innerHTML = `
					<div class="checker-report">
						<strong>🔍 今日 3 句寫作健檢：</strong>
						<ul class="checker-list">${tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
					</div>
				`;
				if (sentences.length >= 3 && words >= 12) {
					Storage.markDailyStep('writingDone');
					Storage.recordSkill('writing', 1);
					Storage.touchStreak(true);
					this.updateHeaderStats();
					this.toast('🎉 今日步驟 ③ 寫作完成！');
				}
			});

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

		openUnitLesson(unitId, opts = {}) {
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
				Storage.markDailyStep('dialogueDone');
				Storage.recordSkill('listening', 1);
				Storage.recordSkill('speaking', 1);
				this.toast('🎧 已記錄今日步驟 ① 對話跟讀！跟著一起唸出來吧');
			});

			if (opts && opts.focusDialogue) {
				const dlgHeading = document.getElementById('playFullDlgBtn');
				if (dlgHeading) setTimeout(() => dlgHeading.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
			}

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
					dictation: '⌨️ 聽寫與拼字練習',
					cloze: '🧩 關鍵字空格填空',
					reverse: '✍️ 中翻法反向輸出'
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
				} else if (q.type === 'dictation' || q.type === 'cloze' || q.type === 'reverse') {
					const accents = (window.DELF_B1_EXAM && window.DELF_B1_EXAM.writingTools.accents) || ['à','é','è','ê','ç','ô','ù','œ'];
					const isCloze = q.type === 'cloze';
					const isReverse = q.type === 'reverse';
					bodyHtml = `
						${isCloze ? `<div class="passage-text" style="margin:0 0 12px;font-weight:700;color:var(--navy);">${esc(q.masked)}</div>` : ''}
						${isReverse ? `<div class="passage-text" style="margin:0 0 12px;font-weight:700;color:var(--navy);">🇹🇼 ${esc(q.zh)}</div>` : ''}
						<div style="margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap;">
							<button type="button" class="btn btn-secondary btn-sm" id="playDictBtn">🔊 ${isReverse ? '聽發音提示' : '聽法文發音'}</button>
							<button type="button" class="btn btn-ghost btn-sm" id="slowDictBtn">🐢 慢速 0.7x</button>
						</div>
						<input type="text" class="dictation-input" id="dictInput" placeholder="${isCloze ? '輸入空格中缺少的法文單字...' : '輸入完整的法文句子...'}" autocomplete="off">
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

				const showResult = (isCorrect, extraNote, detail) => {
					if (isCorrect) correctCount++;
					Storage.touchStreak(isCorrect);
					Storage.recordSrsResult({ fr: q.fr, zh: q.zh, tip: q.tip, unitId: unitId || q.unitId }, isCorrect);
					if (q.type === 'listen') Storage.recordSkill('listening', 1);
					else if (q.type === 'dictation' || q.type === 'cloze' || q.type === 'reverse') Storage.recordSkill('writing', 1);
					self.updateHeaderStats();

					// Play French audio on reveal if autoPlay on
					if (VoiceEngine.autoPlay && q.fr) {
						VoiceEngine.speak(q.fr);
					}
					let comparisonHtml = '';
					if (window.AnswerDiff && detail && detail.userAnswer) {
						if (!isCorrect || detail.mode === 'accent_only') {
							comparisonHtml = window.AnswerDiff.renderComparisonHtml(detail);
						}
					}
					const fb = document.getElementById('quizFeedbackArea');
					fb.innerHTML = `
						<div class="feedback-box ${isCorrect ? 'ok' : 'bad'}">
							<div class="feedback-title">${isCorrect ? '✅ 答對了！Très bien !' : '❌ 再記一次！'} ${extraNote ? `<span class="small">(${esc(extraNote)})</span>` : ''}</div>
							${comparisonHtml}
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
							showResult(
								isCorrect,
								'',
								!isCorrect
									? {
										userAnswer: picked,
										correctAnswer: q.answer,
										mode: q.type === 'listen' ? 'meaning' : 'french',
										userLabel: q.type === 'listen' ? '你選的意思' : '你的選擇',
										correctLabel: q.type === 'listen' ? '正確意思' : '正確句子'
									}
									: null
							);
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

					const renderOrder = (statuses) => {
						if (!chosen.length) {
							zone.innerHTML = '<span class="muted small">點擊下方單字依序排成法文句子…</span>';
						} else {
							zone.innerHTML = chosen.map((item, pos) => {
								const stClass = statuses && statuses[pos] === 'ok'
									? ' is-pos-ok'
									: (statuses && statuses[pos] === 'wrong' ? ' is-pos-wrong' : '');
								return `<button type="button" class="word-chip in-answer${stClass}" data-pos="${pos}">${esc(item.word)}</button>`;
							}).join('');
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
							renderOrder(chosen.map(() => 'ok'));
							showResult(true, attempts > 0 ? `第 ${attempts + 1} 次拼對` : '');
						} else {
							attempts++;
							const orderDiag = window.AnswerDiff
								? window.AnswerDiff.analyzeOrderAttempt(chosen.map(c => c.word), q.words || q.answer.split(/\s+/))
								: null;
							if (orderDiag) {
								renderOrder(orderDiag.statuses);
								fb.innerHTML = `
									<div class="feedback-box bad">
										<div class="feedback-title">❌ 順序還不太對（已嘗試 ${attempts} 次）</div>
										<div class="diff-panel is-compact">
											<div class="diff-row diff-row-user">
												<span class="diff-tag diff-tag-bad">你的排法</span>
												<span class="diff-text">${orderDiag.previewHtml}</span>
											</div>
											${orderDiag.reasons.length ? `
												<div class="diff-reasons">
													<div class="diff-reasons-title">🔎 錯在哪裡：</div>
													<ul>${orderDiag.reasons.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
												</div>
											` : ''}
										</div>
										<div class="small muted">綠色表示位置正確、紅色表示放錯位置；點上方單字可個別退回，或點「看答案」查看完整對照。</div>
									</div>
								`;
							} else {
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
						}
					});

					revealBtn.addEventListener('click', () => {
						if (locked) return;
						lockOrderControls();
						const built = chosen.map(c => c.word).join(' ');
						showResult(
							false,
							'查看正解',
							built
								? { userAnswer: built, correctAnswer: q.answer, mode: 'french', userLabel: '你的排法', correctLabel: '正確句子' }
								: null
						);
					});
				} else if (q.type === 'dictation' || q.type === 'cloze' || q.type === 'reverse') {
					if (q.type === 'dictation' && VoiceEngine.autoPlay) VoiceEngine.speak(q.fr);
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
						const isCloze = q.type === 'cloze';
						let detail = null;
						if (!exactOk && !noAccentOk) {
							detail = {
								userAnswer: val,
								correctAnswer: q.answer,
								accepted: q.accepted,
								mode: 'french',
								userLabel: isCloze ? '你填的字' : '你的作答',
								correctLabel: isCloze ? '正確填空' : '正確答案'
							};
						} else if (noAccentOk) {
							detail = {
								userAnswer: val,
								correctAnswer: q.answer,
								accepted: q.accepted,
								mode: 'accent_only',
								userLabel: isCloze ? '你填的字' : '你的作答'
							};
						}
						showResult(exactOk || noAccentOk, noAccentOk ? '拼字正確，但請留意重音符號！' : '', detail);
					};
					document.getElementById('checkDictBtn').addEventListener('click', submitDict);
					inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitDict(); });
					inp.focus();
				}
			};

			renderQuestion();
		},

		mountCountdownTimer(timerKey, secondsTotal, clockId, toggleId, resetId) {
			let remaining = secondsTotal;
			let running = false;
			const fmt = (sec) => {
				const m = String(Math.floor(sec / 60)).padStart(2, '0');
				const s = String(sec % 60).padStart(2, '0');
				return `${m}:${s}`;
			};
			const renderClock = () => {
				const el = document.getElementById(clockId);
				if (!el) return;
				el.textContent = fmt(remaining);
				el.classList.toggle('is-urgent', remaining <= 300);
			};
			renderClock();
			const toggleBtn = document.getElementById(toggleId);
			const resetBtn = document.getElementById(resetId);
			if (toggleBtn) {
				toggleBtn.addEventListener('click', () => {
					if (running) {
						running = false;
						clearInterval(this._examTimers[timerKey]);
						delete this._examTimers[timerKey];
						toggleBtn.textContent = '▶️ 繼續計時';
					} else {
						if (remaining <= 0) remaining = secondsTotal;
						running = true;
						toggleBtn.textContent = '⏸️ 暫停';
						this._examTimers[timerKey] = setInterval(() => {
							remaining = Math.max(0, remaining - 1);
							renderClock();
							if (remaining === 0) {
								running = false;
								clearInterval(this._examTimers[timerKey]);
								delete this._examTimers[timerKey];
								toggleBtn.textContent = '▶️ 重新計時';
								this.toast('⏰ DELF B1 計時結束！檢視一下作答結果吧');
							}
						}, 1000);
					}
				});
			}
			if (resetBtn) {
				resetBtn.addEventListener('click', () => {
					running = false;
					clearInterval(this._examTimers[timerKey]);
					delete this._examTimers[timerKey];
					remaining = secondsTotal;
					renderClock();
					if (toggleBtn) toggleBtn.textContent = '▶️ 開始計時';
				});
			}
		},

		// ---------------- TAB 2: DELF B1 EXAM STUDIO ----------------
		renderExamStudio() {
			this.clearExamTimers();
			const box = document.getElementById('examContent');
			const exam = window.DELF_B1_EXAM;
			if (!exam) return;

			if (this.activeExamSubtab === 'listening') {
				const list = exam.listening || [];
				const current = list.find(l => l.id === this.selectedListeningId) || list[0];
				if (!current) return;
				this.selectedListeningId = current.id;
				let playCount = 0;

				box.innerHTML = `
					<div class="exam-layout">
						<div class="exam-sidebar">
							${list.map(l => `
								<button type="button" class="exam-item-btn ${l.id === current.id ? 'active' : ''}" data-lid="${l.id}">
									<span class="exam-item-tag">${esc(l.tag)}</span>
									<span class="exam-item-title">${esc(l.title)}</span>
								</button>
							`).join('')}
						</div>
						<div class="card">
							<div class="exam-timer-bar">
								<div>
									<strong>⏱️ DELF B1 聽力計時（總測驗約 25 分鐘）</strong>
									<div class="small muted">${esc(current.durationNote)}</div>
								</div>
								<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
									<span class="exam-timer-clock" id="listenTimerClock">25:00</span>
									<button type="button" class="btn btn-secondary btn-sm" id="listenTimerToggle">▶️ 開始計時</button>
									<button type="button" class="btn btn-ghost btn-sm" id="listenTimerReset">重設</button>
								</div>
							</div>

							<span class="level-tag lv-b1">${esc(current.tag)}</span>
							<h2 style="margin:6px 0 10px;color:var(--navy);font-size:1.22rem;">${esc(current.title)}</h2>

							<div class="listen-box" style="text-align:left;">
								<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
									<button type="button" class="btn btn-primary btn-sm" id="playListeningAudioBtn">🔊 播放完整音檔（已播 <span id="listenPlayCnt">0</span>/2 次）</button>
									<button type="button" class="btn btn-secondary btn-sm" id="slowListeningAudioBtn">🐢 慢速 0.8x</button>
									<button type="button" class="btn btn-ghost btn-sm" id="stopListeningAudioBtn">⏹️ 停止</button>
									<button type="button" class="btn btn-ghost btn-sm" id="toggleTranscriptBtn">📄 顯示法文逐字稿</button>
								</div>
								<div id="listeningTranscriptBox" class="passage-text hidden" style="margin-top:12px;">${esc(current.transcript)}</div>
							</div>

							<details style="margin-bottom:14px;">
								<summary style="cursor:pointer;font-weight:700;color:var(--navy);">🔑 展開本篇關鍵生字（${current.vocab.length} 個）</summary>
								<div class="vocab-chips">
									${current.vocab.map(v => `<span class="vocab-chip"><strong>${esc(v.fr)}</strong> — ${esc(v.zh)}</span>`).join('')}
								</div>
							</details>

							<h3 style="margin:12px 0 10px;color:var(--navy);font-size:1rem;">📝 聽力理解測驗（答錯會自動進入錯題複習）</h3>
							<div id="listeningQuestions">
								${current.questions.map((q, qi) => `
									<div style="margin-bottom:16px;padding-bottom:14px;border-bottom:1px dashed var(--border);" data-lqi="${qi}">
										<p style="font-weight:700;margin:0 0 8px;">${qi + 1}. ${esc(q.q)}</p>
										<div class="options-stack">
											${q.options.map(opt => `<button type="button" class="opt-btn" data-lopt="${esc(opt)}">${esc(opt)}</button>`).join('')}
										</div>
										<div class="reading-fb small" style="margin-top:8px;"></div>
									</div>
								`).join('')}
							</div>
						</div>
					</div>
				`;

				this.mountCountdownTimer('listening', 25 * 60, 'listenTimerClock', 'listenTimerToggle', 'listenTimerReset');

				box.querySelectorAll('[data-lid]').forEach(b => {
					b.addEventListener('click', () => { VoiceEngine.stop(); this.selectedListeningId = b.dataset.lid; this.renderExamStudio(); });
				});
				const spokenText = current.transcript.replace(/^[^:\n]+:\s*/gm, '');
				document.getElementById('playListeningAudioBtn').addEventListener('click', () => {
					playCount++;
					const c = document.getElementById('listenPlayCnt');
					if (c) c.textContent = String(playCount);
					VoiceEngine.speak(spokenText);
				});
				document.getElementById('slowListeningAudioBtn').addEventListener('click', () => VoiceEngine.speak(spokenText, { rate: 0.8 }));
				document.getElementById('stopListeningAudioBtn').addEventListener('click', () => VoiceEngine.stop());
				document.getElementById('toggleTranscriptBtn').addEventListener('click', (e) => {
					const tr = document.getElementById('listeningTranscriptBox');
					const hidden = tr.classList.toggle('hidden');
					e.target.textContent = hidden ? '📄 顯示法文逐字稿' : '📄 隱藏法文逐字稿';
				});

				box.querySelectorAll('[data-lqi]').forEach(qDiv => {
					const qi = Number(qDiv.dataset.lqi);
					const qObj = current.questions[qi];
					const fb = qDiv.querySelector('.reading-fb');
					qDiv.querySelectorAll('.opt-btn').forEach(btn => {
						btn.addEventListener('click', () => {
							const picked = btn.dataset.lopt;
							const ok = picked === qObj.answer;
							qDiv.querySelectorAll('.opt-btn').forEach(b => {
								b.disabled = true;
								if (b.dataset.lopt === qObj.answer) b.classList.add('is-correct');
								else if (b === btn && !ok) b.classList.add('is-wrong');
							});
							if (ok) {
								fb.innerHTML = `<span style="color:var(--green);font-weight:700;">✅ 正確！</span> ${esc(qObj.tip)}`;
							} else {
								const cmp = window.AnswerDiff
									? window.AnswerDiff.renderComparisonHtml({
										userAnswer: picked,
										correctAnswer: qObj.answer,
										mode: 'meaning',
										userLabel: '你的選擇',
										correctLabel: '正確答案',
										compact: true
									})
									: '';
								fb.innerHTML = `<div style="color:var(--red);font-weight:700;margin-bottom:4px;">❌ 答錯已加入錯題複習：</div>${cmp}<div class="feedback-tip" style="margin:6px 0 0;">💡 ${esc(qObj.tip)}</div>`;
							}
							Storage.recordSrsResult({
								fr: qObj.frKey || `${current.title} (${qi + 1})`,
								zh: `${qObj.q} → ${qObj.answer}`,
								tip: qObj.tip,
								unitId: current.id
							}, ok);
							Storage.recordSkill('listening', 1);
							Storage.touchStreak(ok);
							this.updateHeaderStats();
						});
					});
				});
			} else if (this.activeExamSubtab === 'reading') {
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
							<div class="exam-timer-bar">
								<div>
									<strong>⏱️ DELF B1 閱讀真實計時（45 分鐘）</strong>
									<div class="small muted">答錯的題目會自動送進「🔄 錯題複習（SRS）」</div>
								</div>
								<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
									<span class="exam-timer-clock" id="readingTimerClock">45:00</span>
									<button type="button" class="btn btn-secondary btn-sm" id="readingTimerToggle">▶️ 開始計時</button>
									<button type="button" class="btn btn-ghost btn-sm" id="readingTimerReset">重設</button>
								</div>
							</div>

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

				this.mountCountdownTimer('reading', 45 * 60, 'readingTimerClock', 'readingTimerToggle', 'readingTimerReset');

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
							const picked = btn.dataset.ropt;
							const ok = picked === qObj.answer;
							qDiv.querySelectorAll('.opt-btn').forEach(b => {
								b.disabled = true;
								if (b.dataset.ropt === qObj.answer) b.classList.add('is-correct');
								else if (b === btn && !ok) b.classList.add('is-wrong');
							});
							if (ok) {
								fb.innerHTML = `<span style="color:var(--green);font-weight:700;">✅ 正確！</span> ${esc(qObj.tip)}`;
							} else {
								const cmp = window.AnswerDiff
									? window.AnswerDiff.renderComparisonHtml({
										userAnswer: picked,
										correctAnswer: qObj.answer,
										mode: 'meaning',
										userLabel: '你的選擇',
										correctLabel: '正確答案',
										compact: true
									})
									: '';
								fb.innerHTML = `<div style="color:var(--red);font-weight:700;margin-bottom:4px;">❌ 答錯已加入錯題複習：</div>${cmp}<div class="feedback-tip" style="margin:6px 0 0;">💡 ${esc(qObj.tip)}</div>`;
							}
							Storage.recordSrsResult({
								fr: qObj.frKey || `${current.title} (${qi + 1})`,
								zh: `${qObj.q} → ${qObj.answer}`,
								tip: qObj.tip,
								unitId: current.id
							}, ok);
							Storage.recordSkill('reading', 1);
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
				const isMasc = Storage.state.speakingGender === 'm';
				const activeModel = (isMasc && current.modelEssayMasc) ? current.modelEssayMasc : current.modelEssay;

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
							<div class="exam-timer-bar">
								<div>
									<strong>⏱️ DELF B1 寫作真實計時（45 分鐘｜目標 160–180 字）</strong>
									<div class="small muted">建議：審題大綱 5 分鐘 → 寫作 30 分鐘 → 檢查性數時態 10 分鐘</div>
								</div>
								<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
									<span class="exam-timer-clock" id="writingTimerClock">45:00</span>
									<button type="button" class="btn btn-secondary btn-sm" id="writingTimerToggle">▶️ 開始計時</button>
									<button type="button" class="btn btn-ghost btn-sm" id="writingTimerReset">重設</button>
								</div>
							</div>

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
								<span>目前字數：<strong id="writingWordCount">0</strong> 字（統一目標：160–180 字）</span>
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
									<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
										${current.modelEssayMasc ? `
											<div class="gender-toggle-bar">
												<button type="button" class="gender-btn ${!isMasc ? 'active' : ''}" data-wg="f">女性視角</button>
												<button type="button" class="gender-btn ${isMasc ? 'active' : ''}" data-wg="m">男性視角</button>
											</div>
										` : ''}
										<button type="button" class="speak-btn" id="speakModelBtn">🔊 朗讀範文</button>
									</div>
								</div>
								<div class="passage-text">${esc(activeModel)}</div>
								<p class="small muted">${esc(current.modelZh)}</p>
							</div>
						</div>
					</div>
				`;

				this.mountCountdownTimer('writing', 45 * 60, 'writingTimerClock', 'writingTimerToggle', 'writingTimerReset');

				box.querySelectorAll('[data-wid]').forEach(b => {
					b.addEventListener('click', () => { this.selectedWritingId = b.dataset.wid; this.renderExamStudio(); });
				});
				box.querySelectorAll('[data-wg]').forEach(b => {
					b.addEventListener('click', () => {
						Storage.state.speakingGender = b.dataset.wg;
						Storage.save();
						this.renderExamStudio();
						const mb = document.getElementById('modelEssayBox');
						if (mb) mb.classList.remove('hidden');
					});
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
					else if (cnt < current.targetMin) { wsEl.textContent = `還差 ${current.targetMin - cnt} 字達 160 字門檻`; wbEl.style.background = 'var(--gold)'; }
					else if (cnt <= current.targetMax) { wsEl.textContent = '✅ 完美落在 160–180 字黃金區間！'; wbEl.style.background = 'var(--green)'; }
					else { wsEl.textContent = '✨ 超過 180 字，記得精簡並檢查文法準確度！'; wbEl.style.background = 'var(--navy)'; }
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
				document.getElementById('speakModelBtn').addEventListener('click', () => VoiceEngine.speak(activeModel));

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
						? `✅ 字數達標（${words} 字，目標 160–180 字）`
						: `⚠️ 字數不足：目前 ${words} 字，目標為 160–180 字（建議補上具體例子或建議）`);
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
					if (words >= 30) {
						Storage.recordSkill('writing', 1);
						Storage.touchStreak(true);
						this.updateHeaderStats();
					}
				});
			} else if (this.activeExamSubtab === 'speaking') {
				const list = exam.speaking;
				const current = list.find(s => s.id === this.selectedSpeakingId) || list[0];
				this.selectedSpeakingId = current.id;
				const isMasc = Storage.state.speakingGender === 'm';
				const activeKeyPhrases = (isMasc && current.keyPhrasesMasc) ? current.keyPhrasesMasc : current.keyPhrases;
				const activeModel = (isMasc && current.modelAnswerMasc) ? current.modelAnswerMasc : current.modelAnswer;
				const savedCustom = (Storage.state.speakingDrafts && Storage.state.speakingDrafts[current.id] && Storage.state.speakingDrafts[current.id].text) || '';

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
							<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
								<span class="level-tag lv-b1">${esc(current.part)}</span>
								<div style="display:flex;align-items:center;gap:6px;">
									<span class="small muted">範答人稱：</span>
									<div class="gender-toggle-bar">
										<button type="button" class="gender-btn ${!isMasc ? 'active' : ''}" data-sg="f">女性（預設）</button>
										<button type="button" class="gender-btn ${isMasc ? 'active' : ''}" data-sg="m">男性</button>
									</div>
								</div>
							</div>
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
								${activeKeyPhrases.map((kp, i) => `<button type="button" class="connector-chip" data-spk-kp="${i}">🔊 ${esc(kp)}</button>`).join('')}
							</div>

							<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
								<button type="button" class="btn btn-primary btn-sm" id="toggleSpModelBtn">🎙️ 展開範答與跟讀（Shadowing）</button>
								<button type="button" class="btn btn-secondary btn-sm" id="copyModelToCustomBtn">✏️ 複製範答改寫成我的版本</button>
							</div>
							<div id="spModelBox" class="hidden" style="margin-top:12px;">
								<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
									<button type="button" class="btn btn-secondary btn-sm" id="playSpModelBtn">🔊 正常語速跟讀</button>
									<button type="button" class="btn btn-ghost btn-sm" id="slowSpModelBtn">🐢 慢速 0.75x 跟讀</button>
								</div>
								<div class="passage-text">${esc(activeModel)}</div>
							</div>

							<div style="margin-top:16px;padding-top:14px;border-top:1px dashed var(--border);">
								<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
									<strong class="small" style="color:var(--navy);">📝 我的個人改寫講稿（自動存檔，可自行調整性別與背景）</strong>
									<button type="button" class="speak-btn" id="speakCustomSpBtn">🔊 朗讀我的版本</button>
								</div>
								<textarea class="writing-textarea" id="customSpeakingDraft" style="min-height:110px;" placeholder="把範答改寫成你自己的真實經歷、名字與性別（例如 je suis arrivé / je suis convaincu）...">${esc(savedCustom)}</textarea>
							</div>
						</div>
					</div>
				`;

				box.querySelectorAll('[data-sid]').forEach(b => {
					b.addEventListener('click', () => { this.selectedSpeakingId = b.dataset.sid; this.renderExamStudio(); });
				});
				box.querySelectorAll('[data-sg]').forEach(b => {
					b.addEventListener('click', () => {
						Storage.state.speakingGender = b.dataset.sg;
						Storage.save();
						this.renderExamStudio();
					});
				});
				document.getElementById('speakSpPromptBtn').addEventListener('click', () => VoiceEngine.speak(current.prompt));
				box.querySelectorAll('[data-spk-kp]').forEach(b => {
					b.addEventListener('click', () => VoiceEngine.speak(activeKeyPhrases[Number(b.dataset.spkKp)]));
				});
				document.getElementById('toggleSpModelBtn').addEventListener('click', () => {
					document.getElementById('spModelBox').classList.toggle('hidden');
				});
				document.getElementById('playSpModelBtn').addEventListener('click', () => {
					VoiceEngine.speak(activeModel);
					Storage.recordSkill('speaking', 1);
				});
				document.getElementById('slowSpModelBtn').addEventListener('click', () => {
					VoiceEngine.speak(activeModel, { rate: 0.75 });
					Storage.recordSkill('speaking', 1);
				});
				const customTa = document.getElementById('customSpeakingDraft');
				customTa.addEventListener('input', () => Storage.saveSpeakingDraft(current.id, customTa.value));
				document.getElementById('copyModelToCustomBtn').addEventListener('click', () => {
					customTa.value = activeModel;
					Storage.saveSpeakingDraft(current.id, activeModel);
					customTa.focus();
					this.toast('✏️ 已複製範答，現在可以改成你的版本！');
				});
				document.getElementById('speakCustomSpBtn').addEventListener('click', () => {
					if (!customTa.value.trim()) { this.toast('請先在下方輸入或複製你的口說講稿！'); return; }
					VoiceEngine.speak(customTa.value);
					Storage.recordSkill('speaking', 1);
				});
			} else {
				// SPEAKING RESCUE KIT (卡住急救包 + 30秒開口 / 說滿60秒限時挑戰)
				const kit = exam.rescueKit;
				const drill = kit.drills.find(d => d.id === this.selectedRescueId) || kit.drills[0];
				this.selectedRescueId = drill.id;
				const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

				box.innerHTML = `
					<div class="exam-layout">
						<div class="exam-sidebar">
							${kit.drills.map(d => `
								<button type="button" class="exam-item-btn ${d.id === drill.id ? 'active' : ''}" data-rkid="${d.id}">
									<span class="exam-item-tag">🆘 限時開口題</span>
									<span class="exam-item-title">${esc(d.title)}</span>
								</button>
							`).join('')}
						</div>
						<div class="card">
							<div class="rescue-timer-card">
								<span class="rescue-phase-pill" id="rescuePhaseLabel">規則：30 秒內一定要開口 → 連續說滿 60 秒（卡住只能用下方急救句，不可停下來查字典！）</span>
								<h2 style="margin:10px 0 4px;font-size:1.22rem;">${esc(drill.title)}</h2>
								<p style="margin:0 0 6px;opacity:0.95;">🇫🇷 ${esc(drill.prompt)}</p>
								<div class="small" style="opacity:0.85;">💡 ${esc(drill.hint)}</div>
								<div class="rescue-clock-row">
									<div class="rescue-clock" id="rescueClock">00:30</div>
									<div style="display:flex;gap:8px;flex-wrap:wrap;">
										<button type="button" class="btn btn-primary" style="background:#f2b741;color:#241904;" id="startRescueBtn">🚀 開始 30 秒倒數</button>
										<button type="button" class="btn btn-secondary" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.35);" id="iStartedSpeakingBtn" disabled>🎙️ 我開口了！進 60 秒計時</button>
										<button type="button" class="btn btn-ghost" style="color:#fff;border-color:rgba(255,255,255,0.3);" id="resetRescueBtn">重設</button>
									</div>
								</div>
								<div id="rescueLiveTranscript" class="small" style="opacity:0.9;min-height:20px;"></div>
							</div>

							<h3 style="margin:0 0 6px;color:var(--navy);font-size:1rem;">🆘 卡住急救句（點擊直接聽發音，說不下去就唸這句撐場！）</h3>
							${kit.categories.map(cat => `
								<div style="margin-top:12px;">
									<strong class="small" style="color:var(--navy);">${esc(cat.name)}</strong>
									<div class="rescue-grid">
										${cat.items.map(it => `
											<button type="button" class="rescue-phrase-btn" data-rk-say="${esc(it.fr)}">
												<span class="rescue-phrase-fr">🔊 ${esc(it.fr)}</span>
												<span class="rescue-phrase-zh">${esc(it.zh)}</span>
											</button>
										`).join('')}
									</div>
								</div>
							`).join('')}
						</div>
					</div>
				`;

				box.querySelectorAll('[data-rkid]').forEach(b => {
					b.addEventListener('click', () => { this.selectedRescueId = b.dataset.rkid; this.renderExamStudio(); });
				});
				box.querySelectorAll('[data-rk-say]').forEach(b => {
					b.addEventListener('click', () => VoiceEngine.speak(b.dataset.rkSay));
				});

				const clockEl = document.getElementById('rescueClock');
				const phaseEl = document.getElementById('rescuePhaseLabel');
				const startBtn = document.getElementById('startRescueBtn');
				const spokeBtn = document.getElementById('iStartedSpeakingBtn');
				const resetBtn = document.getElementById('resetRescueBtn');
				const liveEl = document.getElementById('rescueLiveTranscript');

				let phase = 'idle'; // 'prep30' | 'speak60' | 'done'
				let secLeft = 30;
				const fmtSec = (s) => `00:${String(Math.max(0, s)).padStart(2, '0')}`;

				const stopRec = () => {
					if (this._activeSpeechRec) {
						try { this._activeSpeechRec.stop(); } catch (e) {}
						this._activeSpeechRec = null;
					}
				};

				const enterSpeak60 = () => {
					if (phase === 'speak60') return;
					phase = 'speak60';
					secLeft = 60;
					clockEl.textContent = '01:00';
					phaseEl.textContent = '🔥 進行中：請持續說滿 60 秒！卡住直接唸下方急救句，別停下來！';
					spokeBtn.disabled = true;
					startBtn.disabled = true;
					clearInterval(this._rescueInterval);
					this._rescueInterval = setInterval(() => {
						secLeft--;
						clockEl.textContent = fmtSec(secLeft);
						if (secLeft <= 0) {
							clearInterval(this._rescueInterval);
							this._rescueInterval = null;
							stopRec();
							phase = 'done';
							phaseEl.textContent = '🎉 挑戰成功！你連續撐滿了 60 秒法文口說！';
							Storage.markDailyStep('speakingDone');
							Storage.recordSkill('speaking', 2);
							Storage.touchStreak(true);
							this.updateHeaderStats();
							this.toast('🎉 完成 1 分鐘不中斷口說！已記錄今日進度');
							startBtn.disabled = false;
							startBtn.textContent = '🔄 再練一輪';
						}
					}, 1000);
				};

				startBtn.addEventListener('click', () => {
					clearInterval(this._rescueInterval);
					stopRec();
					phase = 'prep30';
					secLeft = 30;
					clockEl.textContent = fmtSec(secLeft);
					phaseEl.textContent = '⏳ 30 秒倒數中！想好第一句就立刻開口（或按「我開口了！」）';
					startBtn.disabled = true;
					spokeBtn.disabled = false;
					liveEl.textContent = '';

					// Optional live French speech recognition (Chrome / Edge)
					if (SpeechRec) {
						try {
							const rec = new SpeechRec();
							rec.lang = 'fr-FR';
							rec.continuous = true;
							rec.interimResults = true;
							rec.onresult = (ev) => {
								let txt = '';
								for (let i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript + ' ';
								liveEl.textContent = '🎙️ 即時辨識：' + txt.trim();
								if (phase === 'prep30' && txt.trim().length >= 3) {
									enterSpeak60();
								}
							};
							rec.onerror = () => {};
							rec.start();
							this._activeSpeechRec = rec;
						} catch (e) {}
					}

					this._rescueInterval = setInterval(() => {
						secLeft--;
						clockEl.textContent = fmtSec(secLeft);
						if (secLeft <= 0) {
							this.toast('⏰ 30 秒到！現在強制開始 60 秒口說！');
							enterSpeak60();
						}
					}, 1000);
				});

				spokeBtn.addEventListener('click', enterSpeak60);
				resetBtn.addEventListener('click', () => {
					clearInterval(this._rescueInterval);
					this._rescueInterval = null;
					stopRec();
					phase = 'idle';
					secLeft = 30;
					clockEl.textContent = '00:30';
					phaseEl.textContent = '規則：30 秒內一定要開口 → 連續說滿 60 秒（卡住只能用下方急救句，不可停下來查字典！）';
					startBtn.disabled = false;
					startBtn.textContent = '🚀 開始 30 秒倒數';
					spokeBtn.disabled = true;
					liveEl.textContent = '';
				});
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

			document.getElementById('exportBackupBtn').addEventListener('click', () => this.triggerBackupDownload());

			document.getElementById('importBackupInput').addEventListener('change', (e) => {
				this.handleBackupFileRestore(e.target.files && e.target.files[0]);
				e.target.value = '';
			});

			document.getElementById('phraseSearchInput').addEventListener('input', (e) => {
				this.phraseSearch = e.target.value.trim().toLowerCase();
				this.renderPhraseListOnly();
			});

			document.getElementById('startPhraseQuizBtn').addEventListener('click', () => this.startPhraseQuiz());
			const shadowBtn = document.getElementById('startShadowDrillBtn');
			if (shadowBtn) shadowBtn.addEventListener('click', () => this.startShadowDrill());
			document.getElementById('startFlashcardBtn').addEventListener('click', () => this.startFlashcards());
		},

		bindEditModal() {
			const modal = document.getElementById('editPhraseModal');
			const form = document.getElementById('editPhraseForm');
			const frInp = document.getElementById('editPhraseFr');
			const accentBar = document.getElementById('editAccentBar');
			if (!modal || !form) return;

			const accents = (window.DELF_B1_EXAM && window.DELF_B1_EXAM.writingTools.accents) || ['à','é','è','ê','ç','ô','ù','œ'];
			if (accentBar) {
				accentBar.innerHTML = accents.slice(0, 14).map(ch => `<button type="button" class="accent-key" data-ch="${esc(ch)}">${esc(ch)}</button>`).join('');
				accentBar.querySelectorAll('.accent-key').forEach(k => {
					k.addEventListener('click', () => insertAtCursor(frInp, k.dataset.ch));
				});
			}

			const closeModal = () => modal.classList.add('hidden');
			document.getElementById('closeEditModalBtn').addEventListener('click', closeModal);
			document.getElementById('cancelEditPhraseBtn').addEventListener('click', closeModal);
			modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
			document.addEventListener('keydown', (e) => {
				if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
			});

			form.addEventListener('submit', (e) => {
				e.preventDefault();
				const id = document.getElementById('editPhraseId').value;
				const fr = frInp.value.trim();
				const zh = document.getElementById('editPhraseZh').value.trim();
				const tag = document.getElementById('editPhraseTag').value.trim() || '個人筆記';
				const note = document.getElementById('editPhraseNote').value.trim();
				if (!id || !fr || !zh) return;
				if (Storage.updatePhrase(id, { fr, zh, tag, note })) {
					closeModal();
					this.updateHeaderStats();
					this.renderPhrasebook();
					this.toast('✅ 已儲存修改！');
				}
			});
		},

		openEditPhraseModal(item) {
			const modal = document.getElementById('editPhraseModal');
			if (!modal || !item) return;
			document.getElementById('editPhraseId').value = item.id;
			document.getElementById('editPhraseFr').value = item.fr || '';
			document.getElementById('editPhraseZh').value = item.zh || '';
			document.getElementById('editPhraseTag').value = item.tag || '個人筆記';
			document.getElementById('editPhraseNote').value = item.note || '';
			modal.classList.remove('hidden');
			setTimeout(() => document.getElementById('editPhraseFr').focus(), 40);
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
					this.openEditPhraseModal(item);
				});
			});
		},

		// Build active-output questions from user's phrasebook: Listening + Cloze Fill-in + ZH->FR Reverse
		startPhraseQuiz() {
			const pool = this.getFilteredPhrases();
			const fullPool = Storage.state.userPhrases || [];
			if (pool.length < 4 && fullPool.length < 4) {
				this.toast('⚠️ 至少需要 4 個句型才能產生測驗喔！');
				return;
			}
			const picked = shuffle(pool).slice(0, 9);
			const distractorSource = pool.length >= 6 ? pool : fullPool;

			const makeCloze = (fr) => {
				const tokens = fr.match(/[A-Za-zÀ-ÖØ-öø-ÿ]+/g) || [];
				const candidates = tokens.filter(w => w.length >= 4);
				const target = candidates.length ? candidates[Math.floor(candidates.length / 2)] : tokens[tokens.length - 1];
				if (!target) return null;
				const re = new RegExp(`\\b${target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
				const masked = fr.replace(re, '______');
				if (masked === fr) return null;
				return { masked, missing: target };
			};

			const questions = picked.map((p, i) => {
				const others = shuffle(distractorSource.filter(o => o.id !== p.id)).slice(0, 3);
				const mode = i % 3;
				if (mode === 0) {
					const cloze = makeCloze(p.fr);
					if (cloze) {
						return {
							type: 'cloze',
							prompt: `【空格填空】「${p.zh}」請填入缺少的法文關鍵字：`,
							masked: cloze.masked,
							fr: p.fr,
							zh: p.zh,
							answer: cloze.missing,
							tip: p.note || `完整句子：${p.fr}`
						};
					}
				}
				if (mode === 1) {
					return {
						type: 'reverse',
						prompt: '【中翻法輸出】看中文寫出對應的法文句子（卡住可聽發音提示）：',
						fr: p.fr,
						zh: p.zh,
						answer: p.fr,
						tip: p.note || `分類：${p.tag}`
					};
				}
				return {
					type: 'listen',
					prompt: '【聽力盲測】聽法文發音，選出正確的中文意思：',
					fr: p.fr,
					zh: p.zh,
					options: [p.zh, ...others.map(o => o.zh)],
					answer: p.zh,
					tip: p.note || `分類：${p.tag}`
				};
			});

			document.getElementById('phrasesMainView').classList.add('hidden');
			const practiceEl = document.getElementById('phrasesPracticeView');
			practiceEl.classList.remove('hidden');

			this.runQuizSession({
				container: practiceEl,
				title: `⭐ 句型主動輸出測驗（${this.phraseTagFilter === 'all' ? '全部' : this.phraseTagFilter}）`,
				questions,
				onExit: () => {
					practiceEl.classList.add('hidden');
					document.getElementById('phrasesMainView').classList.remove('hidden');
				}
			});
		},

		// Hear -> Shadow/Speak -> Write active loop so every phrase moves from passive to active
		startShadowDrill() {
			const items = shuffle(this.getFilteredPhrases()).slice(0, 10);
			if (!items.length) { this.toast('目前沒有句型可以練習喔！'); return; }

			document.getElementById('phrasesMainView').classList.add('hidden');
			const el = document.getElementById('phrasesPracticeView');
			el.classList.remove('hidden');

			const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
			const accents = (window.DELF_B1_EXAM && window.DELF_B1_EXAM.writingTools.accents) || ['à','é','è','ê','ç','ô','ù','œ'];
			let idx = 0;

			const renderStep = () => {
				VoiceEngine.stop();
				const p = items[idx];
				let heard = false;
				let spoke = false;
				let wrote = false;
				if (VoiceEngine.autoPlay) { VoiceEngine.speak(p.fr); heard = true; }

				el.innerHTML = `
					<div class="workspace-header">
						<button type="button" class="btn btn-ghost" id="exitShadowBtn">← 返回句型本</button>
						<span class="muted small">🎙️ 聽→說→寫三步循環：${idx + 1} / ${items.length}</span>
					</div>
					<div class="quiz-card">
						<span class="tag-badge">${esc(p.tag)}</span>
						<h3 style="margin:8px 0 4px;color:var(--navy);">🇹🇼 ${esc(p.zh)}</h3>
						${p.note ? `<p class="small muted" style="margin:0 0 12px;">💡 ${esc(p.note)}</p>` : ''}

						<div class="daily-step-card ${heard ? 'is-done' : ''}" id="shStep1" style="margin-bottom:10px;">
							<div class="daily-step-title">① 聽：先聽道地法文語調</div>
							<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
								<button type="button" class="btn btn-secondary btn-sm" id="shPlayBtn">🔊 正常語速</button>
								<button type="button" class="btn btn-ghost btn-sm" id="shSlowBtn">🐢 慢速 0.7x</button>
								<button type="button" class="btn btn-ghost btn-sm" id="shPeekBtn">👁️ 顯示／隱藏法文</button>
							</div>
							<div id="shFrText" class="passage-text" style="margin:6px 0 0;font-weight:700;color:var(--navy);">${esc(p.fr)}</div>
						</div>

						<div class="daily-step-card" id="shStep2" style="margin-bottom:10px;">
							<div class="daily-step-title">② 說：大聲跟著唸出來</div>
							<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
								${SpeechRec ? `<button type="button" class="btn btn-primary btn-sm" id="shMicBtn">🎙️ 開麥克風即時比對 (fr-FR)</button>` : ''}
								<button type="button" class="btn btn-secondary btn-sm" id="shSpokeDoneBtn">✅ 我已大聲唸完 2 遍</button>
							</div>
							<div id="shMicResult" class="small muted"></div>
						</div>

						<div class="daily-step-card" id="shStep3" style="margin-bottom:14px;">
							<div class="daily-step-title">③ 寫：不看提示打出這句法文</div>
							<div class="mini-accent-bar" id="shAccents">
								${accents.slice(0, 14).map(ch => `<button type="button" class="accent-key" data-ch="${esc(ch)}">${esc(ch)}</button>`).join('')}
							</div>
							<input type="text" class="dictation-input" id="shWriteInput" placeholder="憑記憶輸入法文句子..." autocomplete="off">
							<button type="button" class="btn btn-primary btn-sm" id="shCheckWriteBtn">檢查拼寫</button>
							<div id="shWriteFb" class="small" style="margin-top:6px;"></div>
						</div>

						<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
							<button type="button" class="btn btn-danger btn-sm" id="shHardBtn">😵 還不熟（進錯題複習）</button>
							<button type="button" class="btn btn-primary" id="shNextBtn">${idx + 1 < items.length ? '下一句 →' : '🎉 完成本輪練習'}</button>
						</div>
					</div>
				`;

				document.getElementById('exitShadowBtn').addEventListener('click', () => {
					VoiceEngine.stop();
					this.clearExamTimers();
					el.classList.add('hidden');
					document.getElementById('phrasesMainView').classList.remove('hidden');
				});

				const markHeard = () => {
					heard = true;
					document.getElementById('shStep1').classList.add('is-done');
				};
				document.getElementById('shPlayBtn').addEventListener('click', () => { VoiceEngine.speak(p.fr); markHeard(); });
				document.getElementById('shSlowBtn').addEventListener('click', () => { VoiceEngine.speak(p.fr, { rate: 0.7 }); markHeard(); });
				document.getElementById('shPeekBtn').addEventListener('click', () => {
					document.getElementById('shFrText').classList.toggle('hidden');
				});

				const markSpoke = () => {
					spoke = true;
					document.getElementById('shStep2').classList.add('is-done');
					Storage.recordSkill('speaking', 1);
				};
				document.getElementById('shSpokeDoneBtn').addEventListener('click', () => {
					markSpoke();
					document.getElementById('shMicResult').textContent = '✅ 已完成開口跟讀！接著試著隱藏原文寫出來吧。';
				});

				const micBtn = document.getElementById('shMicBtn');
				if (micBtn && SpeechRec) {
					micBtn.addEventListener('click', () => {
						try {
							const rec = new SpeechRec();
							rec.lang = 'fr-FR';
							rec.interimResults = false;
							const resEl = document.getElementById('shMicResult');
							resEl.textContent = '🎙️ 聆聽中，請用法文大聲唸出來...';
							rec.onresult = (ev) => {
								const said = (ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || '';
								const ok = stripAccents(said) === stripAccents(p.fr) || normExact(said).includes(normExact(p.fr).slice(0, 12));
								resEl.innerHTML = `你唸出：<strong>${esc(said)}</strong> — ${ok ? '<span style="color:var(--green);font-weight:700;">✅ 發音辨識很清楚！</span>' : '<span style="color:var(--gold);font-weight:700;">💪 再聽一次語調跟著唸看看</span>'}`;
								markSpoke();
							};
							rec.onerror = () => { resEl.textContent = '⚠️ 麥克風辨識未啟動，可直接點「我已大聲唸完 2 遍」。'; };
							rec.start();
							this._activeSpeechRec = rec;
						} catch (e) {}
					});
				}

				const wInp = document.getElementById('shWriteInput');
				el.querySelectorAll('#shAccents .accent-key').forEach(k => {
					k.addEventListener('click', () => insertAtCursor(wInp, k.dataset.ch));
				});
				const checkWrite = () => {
					const val = wInp.value.trim();
					if (!val) return;
					const exactOk = normExact(val) === normExact(p.fr);
					const noAccOk = !exactOk && stripAccents(val) === stripAccents(p.fr);
					const fbEl = document.getElementById('shWriteFb');
					if (exactOk) {
						wrote = true;
						document.getElementById('shStep3').classList.add('is-done');
						fbEl.innerHTML = `<span style="color:var(--green);font-weight:700;">✅ 拼寫完全過關！</span>`;
						Storage.recordSkill('writing', 1);
					} else if (noAccOk) {
						wrote = true;
						document.getElementById('shStep3').classList.add('is-done');
						const cmp = window.AnswerDiff
							? window.AnswerDiff.renderComparisonHtml({
								userAnswer: val,
								correctAnswer: p.fr,
								mode: 'accent_only',
								userLabel: '你的拼寫',
								compact: true
							})
							: '';
						fbEl.innerHTML = `<div style="color:var(--green);font-weight:700;margin-bottom:4px;">✅ 拼寫過關！（小提醒：留意重音符號）</div>${cmp}`;
						Storage.recordSkill('writing', 1);
					} else {
						const cmp = window.AnswerDiff
							? window.AnswerDiff.renderComparisonHtml({
								userAnswer: val,
								correctAnswer: p.fr,
								mode: 'french',
								userLabel: '你的拼寫',
								correctLabel: '正確句子',
								compact: true
							})
							: `<div>${esc(p.fr)}</div>`;
						fbEl.innerHTML = `<div style="color:var(--red);font-weight:700;margin-bottom:4px;">❌ 拼寫還有地方不太一樣（可直接修改後再按「檢查拼寫」）：</div>${cmp}`;
					}
				};
				document.getElementById('shCheckWriteBtn').addEventListener('click', checkWrite);
				wInp.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkWrite(); });

				const finishCard = (remembered) => {
					Storage.recordSrsResult({ fr: p.fr, zh: p.zh, tip: p.note || p.tag }, remembered);
					Storage.recordSkill('listening', 1);
					Storage.touchStreak(remembered);
					this.updateHeaderStats();
					if (idx + 1 < items.length) {
						idx++;
						renderStep();
					} else {
						this.toast('🎉 完成本輪「聽→說→寫」句型循環！');
						el.classList.add('hidden');
						document.getElementById('phrasesMainView').classList.remove('hidden');
						this.renderPhrasebook();
					}
				};
				document.getElementById('shHardBtn').addEventListener('click', () => finishCard(false));
				document.getElementById('shNextBtn').addEventListener('click', () => finishCard(wrote || spoke));
			};
			renderStep();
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
					<p class="muted small" style="margin:0 0 14px;">你在單元練習、DELF 閱讀／聽力、句型本或翻卡做錯的題目都會立刻排入今日複習；連續答對會自動拉長複習間隔（1天 → 3天 → 7天 → 14天 → 30天）。</p>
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
