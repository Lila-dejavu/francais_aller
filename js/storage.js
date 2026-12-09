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
				version: 1,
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
				writingDrafts: {},
				examProgress: { reading: {}, speaking: {} },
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
						examProgress: {
							reading: (parsed.examProgress && parsed.examProgress.reading) || {},
							speaking: (parsed.examProgress && parsed.examProgress.speaking) || {}
						}
					};
					if (!Array.isArray(this.state.userPhrases)) {
						this.state.userPhrases = def.userPhrases;
					}
					return this.state;
				}
			} catch (e) {
				console.warn('Storage load fallback:', e);
			}
			this.state = this._defaultState();
			this.save();
			return this.state;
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
			return JSON.stringify(this.state, null, 2);
		},

		importBackup(jsonText) {
			const parsed = JSON.parse(jsonText);
			if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.userPhrases)) {
				throw new Error('無效的備份檔格式');
			}
			this.state = { ...this._defaultState(), ...parsed };
			this.save();
			return true;
		}
	};

	window.Storage = Storage;
})();
