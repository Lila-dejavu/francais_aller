// ===== Fast Unified Storage, SRS Scheduler & Custom Phrase Manager =====
(function () {
	'use strict';

	const STORAGE_KEY = 'cap_delf_b1_v1';
	const SRS_INTERVALS_DAYS = [0, 1, 3, 7, 14, 30];

	function todayStr() {
		const d = new Date();
		const y = d.getFullYear();
		const m = String(d.getMonth() + 1).padStart(2, '0');
		const day = String(d.getDate()).padStart(2, '0');
		return `${y}-${m}-${day}`;
	}

	function makeId(prefix) {
		return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
	}

	const Storage = {
		state: null,

		_defaultState() {
			const seed = Array.isArray(window.USER_PHRASES_SEED) ? window.USER_PHRASES_SEED : [];
			return {
				version: 2,
				seedVersion: 3,
				completedUnits: {},
				srs: {},
				userPhrases: seed.map((p, idx) => ({
					id: `seed_${idx + 1}`,
					fr: (p.fr || '').trim(),
					zh: (p.zh || '').trim(),
					tag: p.tag || '日常實用',
					note: p.note || '',
					createdAt: Date.now() - (seed.length - idx) * 1000
				})),
				streak: { count: 0, lastDate: null, totalAnswered: 0, totalCorrect: 0 },
				skills: { listening: 0, speaking: 0, reading: 0, writing: 0 },
				daily: { date: todayStr(), dialogueDone: false, speakingDone: false, writingDone: false, dailyWritingDraft: '' },
				writingDrafts: {},
				speakingDrafts: {},
				speakingGender: 'f',
				lastBackupAt: null,
				examProgress: { listening: {}, reading: {}, writing: {}, speaking: {} },
				settings: { rate: 0.9, autoPlay: true, blindListening: true }
			};
		},

		load() {
			try {
				const raw = localStorage.getItem(STORAGE_KEY);
				if (raw) {
					const parsed = JSON.parse(raw);
					const def = this._defaultState();
					this.state = {
						...def,
						...parsed,
						settings: { ...def.settings, ...(parsed.settings || {}) },
						streak: { ...def.streak, ...(parsed.streak || {}) },
						skills: { ...def.skills, ...(parsed.skills || {}) },
						daily: { ...def.daily, ...(parsed.daily || {}) },
						speakingDrafts: parsed.speakingDrafts || {},
						speakingGender: parsed.speakingGender === 'm' ? 'm' : 'f',
						examProgress: {
							listening: (parsed.examProgress && parsed.examProgress.listening) || {},
							reading: (parsed.examProgress && parsed.examProgress.reading) || {},
							writing: (parsed.examProgress && parsed.examProgress.writing) || {},
							speaking: (parsed.examProgress && parsed.examProgress.speaking) || {}
						}
					};
					if (!Array.isArray(this.state.userPhrases)) {
						this.state.userPhrases = def.userPhrases;
					}
					this._migrateSeedV2();
					this._migrateSeedV3();
					return this.state;
				}
			} catch (e) {
				console.warn('Storage load fallback:', e);
			}
			this.state = this._defaultState();
			this.save();
			return this.state;
		},

		_migrateSeedV2() {
			if (!this.state || (this.state.seedVersion || 0) >= 2) return;
			const patches = {
				"je t' aime": { fr: "Je t'aime.", zh: "我愛你。" },
				"merci": { fr: "Merci.", zh: "謝謝。", note: "發音：/mɛʁ.si/（ㄇㄝㄦ-ㄙㄧ，重音在第二音節）" },
				"j'ai faim": { fr: "J'ai faim.", zh: "我餓了。" },
				"pas de soucis.": { fr: "Pas de soucis.", zh: "沒問題 / 不客氣。" },
				"ça va vraiment m'aider.": { fr: "Ça va vraiment m'aider.", zh: "這真的會幫到我。" },
				"ça va vraiment changer sa vie.)": { fr: "Ça va vraiment changer sa vie.", zh: "這真的會改變他的生活。" },
				"j'ai la flemme de faire des amis avec les coréens.": {
					fr: "J'ai la flemme de me faire des amis parmi les Coréens.",
					zh: "我懶得跟韓國人交朋友。",
					note: "交朋友用反身動詞 se faire des amis；民族名詞（les Coréens）首字母要大寫。"
				},
				"j'ai la flemme de mémoriser les noms de plantes": { fr: "J'ai la flemme de mémoriser les noms de plantes." },
				"je ne suis pas sorti dehors depuis des jours parce que j'ai honte de ma gueule.": {
					fr: "Je ne suis pas sorti(e) dehors depuis des jours parce que j'ai honte de ma gueule."
				},
				"j'ai zappé le cours ce matin parce que je me suis levée trop tard.": {
					fr: "J'ai zappé le cours ce matin parce que je me suis levé(e) trop tard."
				},
				"je me suis disputé avec mes parents parce que je voulais partir chercher du boulot à paris.": {
					fr: "Je me suis disputé(e) avec mes parents parce que je voulais partir chercher du boulot à Paris."
				},
				"je n'avais jamais eu l'intention de voyager seule en asie.": {
					fr: "Je n'avais jamais eu l'intention de voyager seul(e) en Asie."
				}
			};
			const seen = new Set();
			this.state.userPhrases = (this.state.userPhrases || []).filter(p => {
				if (!p || !p.fr) return false;
				const low = p.fr.trim().toLowerCase();
				const patch = patches[low];
				if (patch) {
					if (patch.fr) p.fr = patch.fr;
					if (patch.zh) p.zh = patch.zh;
					if (patch.note && !p.note) p.note = patch.note;
				}
				const normKey = p.fr.trim().toLowerCase();
				if (seen.has(normKey)) return false; // drop exact duplicates (e.g. postulé pour ce job)
				seen.add(normKey);
				return true;
			});
			this.state.seedVersion = 2;
			this.save();
		},

		_migrateSeedV3() {
			if (!this.state || (this.state.seedVersion || 0) >= 3) return;
			const seed = Array.isArray(window.USER_PHRASES_SEED) ? window.USER_PHRASES_SEED : [];
			// Keep all manually added / bulk-imported user phrases (non-seed IDs) untouched
			const customPhrases = (this.state.userPhrases || []).filter(p =>
				p && p.fr && !String(p.id || '').startsWith('seed_')
			);
			const customKeys = new Set(customPhrases.map(p => p.fr.trim().toLowerCase()));
			const now = Date.now();
			const refinedSeed = seed
				.filter(p => p && p.fr && !customKeys.has(p.fr.trim().toLowerCase()))
				.map((p, idx) => ({
					id: `seed_${idx + 1}`,
					fr: (p.fr || '').trim(),
					zh: (p.zh || '').trim(),
					tag: p.tag || '日常實用',
					note: p.note || '',
					createdAt: now - (seed.length - idx) * 1000
				}));
			this.state.userPhrases = [...customPhrases, ...refinedSeed];
			this.state.seedVersion = 3;
			this.save();
		},

		recordSkill(skill, delta = 1) {
			if (!this.state.skills) this.state.skills = { listening: 0, speaking: 0, reading: 0, writing: 0 };
			if (typeof this.state.skills[skill] !== 'number') this.state.skills[skill] = 0;
			this.state.skills[skill] += delta;
			this.save();
		},

		getDailyState() {
			const today = todayStr();
			if (!this.state.daily || this.state.daily.date !== today) {
				this.state.daily = {
					date: today,
					dialogueDone: false,
					speakingDone: false,
					writingDone: false,
					dailyWritingDraft: (this.state.daily && this.state.daily.dailyWritingDraft) || ''
				};
				this.save();
			}
			return this.state.daily;
		},

		markDailyStep(step) {
			const d = this.getDailyState();
			if (step in d) {
				d[step] = true;
				this.save();
			}
		},

		saveSpeakingDraft(taskId, text) {
			if (!this.state.speakingDrafts) this.state.speakingDrafts = {};
			this.state.speakingDrafts[taskId] = { text: String(text || ''), savedAt: Date.now() };
			this.save();
		},

		save() {
			if (!this.state) return;
			try {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
			} catch (e) {
				console.warn('Storage save failed:', e);
			}
		},

		touchStreak(isCorrect) {
			const st = this.state.streak;
			const today = todayStr();
			if (st.lastDate !== today) {
				if (st.lastDate) {
					const prev = new Date(st.lastDate + 'T00:00:00');
					const curr = new Date(today + 'T00:00:00');
					const diffDays = Math.round((curr - prev) / 86400000);
					st.count = (diffDays === 1) ? (st.count + 1) : 1;
				} else {
					st.count = 1;
				}
				st.lastDate = today;
			}
			st.totalAnswered = (st.totalAnswered || 0) + 1;
			if (isCorrect) st.totalCorrect = (st.totalCorrect || 0) + 1;
			this.save();
		},

		// --- Unit completion ---
		recordUnitComplete(unitId, correctCount, totalCount) {
			const ratio = totalCount > 0 ? correctCount / totalCount : 1;
			const stars = ratio >= 0.9 ? 3 : (ratio >= 0.7 ? 2 : 1);
			const prev = this.state.completedUnits[unitId];
			this.state.completedUnits[unitId] = {
				stars: Math.max(stars, prev ? prev.stars : 0),
				bestScore: Math.max(correctCount, prev ? prev.bestScore : 0),
				total: totalCount,
				completedAt: Date.now()
			};
			this.save();
			return stars;
		},

		// --- Spaced Repetition (SRS) ---
		recordSrsResult(item, isCorrect) {
			if (!item || !item.fr) return;
			const key = item.fr.trim().toLowerCase();
			const now = Date.now();
			const existing = this.state.srs[key] || {
				fr: item.fr.trim(),
				zh: (item.zh || '').trim(),
				tip: (item.tip || '').trim(),
				unitId: item.unitId || null,
				level: 0,
				lapses: 0,
				correct: 0,
				nextDue: now
			};
			if (item.zh) existing.zh = item.zh.trim();
			if (item.tip) existing.tip = item.tip.trim();

			if (isCorrect) {
				existing.correct += 1;
				existing.level = Math.min(SRS_INTERVALS_DAYS.length - 1, existing.level + 1);
				const days = SRS_INTERVALS_DAYS[existing.level];
				existing.nextDue = now + days * 86400000;
			} else {
				existing.lapses += 1;
				existing.level = 0;
				// Review again immediately in SRS queue
				existing.nextDue = now;
			}
			this.state.srs[key] = existing;
			this.save();
		},

		getDueSrsItems(limit = 20) {
			const now = Date.now();
			return Object.values(this.state.srs || {})
				.filter(item => item.nextDue <= now)
				.sort((a, b) => (a.level - b.level) || (b.lapses - a.lapses) || (a.nextDue - b.nextDue))
				.slice(0, limit);
		},

		getAllSrsStats() {
			const items = Object.values(this.state.srs || {});
			const now = Date.now();
			let due = 0, learning = 0, mastered = 0;
			items.forEach(it => {
				if (it.nextDue <= now) due++;
				if (it.level >= 3) mastered++;
				else learning++;
			});
			return { total: items.length, due, learning, mastered };
		},

		// --- User Custom Phrases (Instant CRUD, Zero Lag) ---
		addPhrase({ fr, zh, tag, note }) {
			const cleanFr = (fr || '').trim();
			const cleanZh = (zh || '').trim();
			if (!cleanFr || !cleanZh) return null;
			// Prevent exact duplicate
			const dup = this.state.userPhrases.find(p => p.fr.toLowerCase() === cleanFr.toLowerCase());
			if (dup) {
				dup.zh = cleanZh;
				if (tag) dup.tag = tag.trim();
				if (note !== undefined) dup.note = note.trim();
				this.save();
				return dup;
			}
			const item = {
				id: makeId('phr'),
				fr: cleanFr,
				zh: cleanZh,
				tag: (tag || '個人筆記').trim(),
				note: (note || '').trim(),
				createdAt: Date.now()
			};
			this.state.userPhrases.unshift(item);
			this.save();
			return item;
		},

		bulkImportPhrases(rawText, defaultTag) {
			const lines = String(rawText || '').split(/\r?\n/);
			let added = 0;
			let updated = 0;
			const tag = (defaultTag || '批次匯入').trim();
			lines.forEach(line => {
				const trimmed = line.trim();
				if (!trimmed) return;
				// Support separators: "|", Tab (from Excel/Sheets!), " - ", "＝", "="
				let parts = null;
				if (trimmed.includes('\t')) parts = trimmed.split('\t');
				else if (trimmed.includes('|')) parts = trimmed.split('|');
				else if (trimmed.includes(' - ')) parts = trimmed.split(' - ');
				else if (trimmed.includes('=')) parts = trimmed.split('=');
				if (!parts || parts.length < 2) return;

				const fr = parts[0].trim();
				const zh = parts[1].trim();
				const note = parts[2] ? parts[2].trim() : '';
				if (!fr || !zh) return;

				const exists = this.state.userPhrases.some(p => p.fr.toLowerCase() === fr.toLowerCase());
				this.addPhrase({ fr, zh, tag, note });
				if (exists) updated++; else added++;
			});
			return { added, updated };
		},

		updatePhrase(id, patch) {
			const item = this.state.userPhrases.find(p => p.id === id);
			if (!item) return false;
			if (typeof patch.fr === 'string' && patch.fr.trim()) item.fr = patch.fr.trim();
			if (typeof patch.zh === 'string' && patch.zh.trim()) item.zh = patch.zh.trim();
			if (typeof patch.tag === 'string' && patch.tag.trim()) item.tag = patch.tag.trim();
			if (typeof patch.note === 'string') item.note = patch.note.trim();
			this.save();
			return true;
		},

		deletePhrase(id) {
			const before = this.state.userPhrases.length;
			this.state.userPhrases = this.state.userPhrases.filter(p => p.id !== id);
			if (this.state.userPhrases.length !== before) {
				this.save();
				return true;
			}
			return false;
		},

		saveWritingDraft(taskId, text) {
			this.state.writingDrafts[taskId] = { text: String(text || ''), savedAt: Date.now() };
			this.save();
		},

		exportBackup() {
			this.state.lastBackupAt = Date.now();
			this.save();
			return JSON.stringify(this.state, null, 2);
		},

		importBackup(jsonText) {
			const parsed = JSON.parse(jsonText);
			if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.userPhrases)) {
				throw new Error('無效的備份檔格式');
			}
			const def = this._defaultState();
			this.state = {
				...def,
				...parsed,
				settings: { ...def.settings, ...(parsed.settings || {}) },
				streak: { ...def.streak, ...(parsed.streak || {}) },
				skills: { ...def.skills, ...(parsed.skills || {}) },
				daily: { ...def.daily, ...(parsed.daily || {}) },
				examProgress: { ...def.examProgress, ...(parsed.examProgress || {}) }
			};
			this._migrateSeedV2();
			this.save();
			return true;
		}
	};

	window.Storage = Storage;
})();
