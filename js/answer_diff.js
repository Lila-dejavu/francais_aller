// ===== Cap DELF B1 — French Answer Comparison & Mistake Diagnostic Engine =====
// Highlights exact differences between a learner's answer and the target answer,
// and produces clear Traditional Chinese explanations of where/why mistakes occurred.
(function () {
	'use strict';

	function esc(str) {
		return String(str || '')
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;');
	}

	function normExact(str) {
		return String(str || '')
			.trim()
			.toLowerCase()
			.replace(/[’‘`]/g, "'")
			.replace(/[.,!?;:«»"()]/g, '')
			.replace(/\s+/g, ' ')
			.trim();
	}

	function stripAccents(str) {
		return normExact(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
	}

	function stripCharAccents(ch) {
		return String(ch || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
	}

	function hasCJK(str) {
		return /[\u4e00-\u9fff]/.test(String(str || ''));
	}

	// Tokenize French text into alignable word tokens while splitting standard clitic elisions
	// (e.g. "J'achète" -> ["J'", "achète"]) so contractions align cleanly with "Je" / "achète".
	const ELISION_RE = /^(l|d|j|n|m|t|s|c|qu|jusqu|lorsqu|puisqu|quelqu)'(.+)$/i;

	function tokenizeFrench(text) {
		const rawWords = String(text || '')
			.trim()
			.replace(/[’‘`]/g, "'")
			.split(/\s+/)
			.filter(Boolean);

		const tokens = [];
		rawWords.forEach((raw) => {
			// Strip leading/trailing punctuation for comparison while keeping display clean
			const clean = raw.replace(/^[.,!?;:«»"()]+|[.,!?;:«»"()]+$/g, '');
			if (!clean) return;

			const m = clean.match(ELISION_RE);
			if (m && clean.toLowerCase() !== "aujourd'hui") {
				const clitic = m[1] + "'";
				const rest = m[2];
				tokens.push({
					raw: clitic,
					norm: clitic.toLowerCase(),
					plain: stripAccents(clitic),
					noSpaceAfter: true
				});
				tokens.push({
					raw: rest,
					norm: rest.toLowerCase(),
					plain: stripAccents(rest),
					noSpaceAfter: false
				});
			} else {
				tokens.push({
					raw: clean,
					norm: clean.toLowerCase(),
					plain: stripAccents(clean),
					noSpaceAfter: false
				});
			}
		});
		return tokens;
	}

	// Character-level Levenshtein distance
	function charEditDistance(a, b) {
		const m = a.length;
		const n = b.length;
		const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
		for (let i = 0; i <= m; i++) dp[i][0] = i;
		for (let j = 0; j <= n; j++) dp[0][j] = j;
		for (let i = 1; i <= m; i++) {
			for (let j = 1; j <= n; j++) {
				const cost = a[i - 1] === b[j - 1] ? 0 : 1;
				dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
			}
		}
		return dp[m][n];
	}

	function wordSimilarity(a, b) {
		const pa = stripAccents(a);
		const pb = stripAccents(b);
		if (!pa && !pb) return 1;
		if (!pa || !pb) return 0;
		const dist = charEditDistance(pa, pb);
		return 1 - dist / Math.max(pa.length, pb.length);
	}

	// Character-level diff between two words for pinpointing exact letter / accent differences
	function diffWordChars(userWord, targetWord) {
		const uChars = Array.from(String(userWord || ''));
		const tChars = Array.from(String(targetWord || ''));
		const m = uChars.length;
		const n = tChars.length;

		const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
		for (let i = 0; i <= m; i++) dp[i][0] = i;
		for (let j = 0; j <= n; j++) dp[0][j] = j;

		for (let i = 1; i <= m; i++) {
			for (let j = 1; j <= n; j++) {
				const uc = uChars[i - 1].toLowerCase();
				const tc = tChars[j - 1].toLowerCase();
				let cost = 1;
				if (uc === tc) cost = 0;
				else if (stripCharAccents(uc) === stripCharAccents(tc)) cost = 0.25;
				dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
			}
		}

		const ops = [];
		let i = m;
		let j = n;
		while (i > 0 || j > 0) {
			if (i > 0 && j > 0) {
				const uc = uChars[i - 1].toLowerCase();
				const tc = tChars[j - 1].toLowerCase();
				const cost = uc === tc ? 0 : (stripCharAccents(uc) === stripCharAccents(tc) ? 0.25 : 1);
				if (Math.abs(dp[i][j] - (dp[i - 1][j - 1] + cost)) < 1e-6) {
					ops.push({
						type: cost === 0 ? 'eq' : (cost === 0.25 ? 'accent' : 'sub'),
						u: uChars[i - 1],
						t: tChars[j - 1]
					});
					i--;
					j--;
					continue;
				}
			}
			if (i > 0 && Math.abs(dp[i][j] - (dp[i - 1][j] + 1)) < 1e-6) {
				ops.push({ type: 'del', u: uChars[i - 1], t: '' });
				i--;
			} else {
				ops.push({ type: 'ins', u: '', t: tChars[j - 1] });
				j--;
			}
		}
		ops.reverse();

		let userHtml = '';
		let targetHtml = '';
		const accentDetails = [];
		const missingChars = [];
		const extraChars = [];

		ops.forEach((op) => {
			if (op.type === 'eq') {
				userHtml += esc(op.u);
				targetHtml += esc(op.t);
			} else if (op.type === 'accent') {
				userHtml += `<mark class="diff-accent-ch">${esc(op.u)}</mark>`;
				targetHtml += `<mark class="diff-accent-ch">${esc(op.t)}</mark>`;
				accentDetails.push(`${op.u}→${op.t}`);
			} else if (op.type === 'sub') {
				userHtml += `<span class="diff-bad-ch">${esc(op.u)}</span>`;
				targetHtml += `<span class="diff-fix-ch">${esc(op.t)}</span>`;
			} else if (op.type === 'del') {
				userHtml += `<span class="diff-bad-ch">${esc(op.u)}</span>`;
				extraChars.push(op.u);
			} else if (op.type === 'ins') {
				targetHtml += `<span class="diff-fix-ch">${esc(op.t)}</span>`;
				missingChars.push(op.t);
			}
		});

		return { userHtml, targetHtml, accentDetails, missingChars, extraChars };
	}

	// French grammatical helper sets for targeted error explanations
	const AVOIR_FORMS = new Set(['ai', 'as', 'a', 'avons', 'avez', 'ont', 'avais', 'avait', 'avions', 'aviez', 'avaient', 'aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront', 'aie', 'aies', 'ait', 'ayons', 'ayez', 'aient']);
	const ETRE_FORMS = new Set(['suis', 'es', 'est', 'sommes', 'êtes', 'etes', 'sont', 'étais', 'etais', 'était', 'etait', 'étions', 'etions', 'étiez', 'etiez', 'étaient', 'etaient', 'serai', 'seras', 'sera', 'serons', 'serez', 'seront', 'sois', 'soit', 'soyons', 'soyez', 'soient']);
	const ARTICLES = new Set(['le', 'la', 'les', "l'", 'un', 'une', 'des', 'du', 'au', 'aux', 'mon', 'ma', 'mes', 'ton', 'ta', 'tes', 'son', 'sa', 'ses', 'notre', 'nos', 'votre', 'vos', 'leur', 'leurs', 'ce', 'cet', 'cette', 'ces']);
	const PREPOSITIONS = new Set(['à', 'a', 'de', "d'", 'du', 'des', 'au', 'aux', 'en', 'dans', 'sur', 'sous', 'pour', 'par', 'avec', 'sans', 'chez', 'vers', 'entre', 'pendant', 'depuis', 'contre', 'malgré', 'malgre']);
	const NEGATIONS = new Set(['ne', "n'", 'pas', 'jamais', 'plus', 'rien', 'personne', 'aucun', 'aucune']);
	const PRONOUNS = new Set(['je', "j'", 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles', 'me', "m'", 'te', "t'", 'se', "s'", 'le', 'la', 'les', 'lui', 'leur', 'y', 'en', 'qui', 'que', "qu'", 'dont', 'où', 'ou']);
	const ELISION_PAIRS = {
		"je": "j'", "j'": "je",
		"ne": "n'", "n'": "ne",
		"le": "l'", "la": "l'", "l'": "le/la",
		"de": "d'", "d'": "de",
		"me": "m'", "m'": "me",
		"te": "t'", "t'": "te",
		"se": "s'", "s'": "se",
		"ce": "c'", "c'": "ce",
		"que": "qu'", "qu'": "que",
		"jusque": "jusqu'", "jusqu'": "jusque",
		"lorsque": "lorsqu'", "lorsqu'": "lorsque",
		"puisque": "puisqu'", "puisqu'": "puisque"
	};

	function isElisionPair(a, b) {
		const na = a.toLowerCase();
		const nb = b.toLowerCase();
		if (na === "l'" && (nb === 'le' || nb === 'la')) return true;
		if (nb === "l'" && (na === 'le' || na === 'la')) return true;
		return ELISION_PAIRS[na] === nb;
	}

	function isAuxMismatch(a, b) {
		const na = a.toLowerCase();
		const nb = b.toLowerCase();
		return (AVOIR_FORMS.has(na) && ETRE_FORMS.has(nb)) || (ETRE_FORMS.has(na) && AVOIR_FORMS.has(nb));
	}

	function isAgreementDiff(u, t) {
		const nu = u.toLowerCase();
		const nt = t.toLowerCase();
		if (nu === nt) return false;
		// Check trailing e / s / es / x when stem is identical (length >= 3)
		const endings = ['e', 's', 'es', 'x'];
		for (let k = 0; k < endings.length; k++) {
			const suf = endings[k];
			if (nt === nu + suf && nu.length >= 3) return { type: 'missing', suf };
			if (nu === nt + suf && nt.length >= 3) return { type: 'extra', suf };
		}
		if (nu.endsWith('é') && (nt === nu + 'e' || nt === nu + 's' || nt === nu + 'es')) {
			return { type: 'missing', suf: nt.slice(nu.length) };
		}
		if (nt.endsWith('é') && (nu === nt + 'e' || nu === nt + 's' || nu === nt + 'es')) {
			return { type: 'extra', suf: nu.slice(nt.length) };
		}
		return false;
	}

	function tokenSubCost(uTok, tTok) {
		if (uTok.norm === tTok.norm) return 0;
		if (uTok.plain === tTok.plain) return 0.25;
		if (isElisionPair(uTok.norm, tTok.norm)) return 0.35;
		if (isAuxMismatch(uTok.norm, tTok.norm)) return 0.7;
		if (ARTICLES.has(uTok.norm) && ARTICLES.has(tTok.norm)) return 0.75;
		if (PREPOSITIONS.has(uTok.norm) && PREPOSITIONS.has(tTok.norm)) return 0.8;
		const sim = wordSimilarity(uTok.norm, tTok.norm);
		if (sim >= 0.5) return 0.85;
		return 1.5;
	}

	// Align user and target token lists using weighted Levenshtein DP
	function alignTokens(uTokens, tTokens) {
		const m = uTokens.length;
		const n = tTokens.length;
		const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
		for (let i = 0; i <= m; i++) dp[i][0] = i;
		for (let j = 0; j <= n; j++) dp[0][j] = j;

		for (let i = 1; i <= m; i++) {
			for (let j = 1; j <= n; j++) {
				const subCost = tokenSubCost(uTokens[i - 1], tTokens[j - 1]);
				dp[i][j] = Math.min(
					dp[i - 1][j] + 1,
					dp[i][j - 1] + 1,
					dp[i - 1][j - 1] + subCost
				);
			}
		}

		const ops = [];
		let i = m;
		let j = n;
		while (i > 0 || j > 0) {
			if (i > 0 && j > 0) {
				const subCost = tokenSubCost(uTokens[i - 1], tTokens[j - 1]);
				if (Math.abs(dp[i][j] - (dp[i - 1][j - 1] + subCost)) < 1e-6) {
					ops.push({
						op: subCost === 0 ? 'eq' : (subCost === 0.25 ? 'accent' : 'sub'),
						u: uTokens[i - 1],
						t: tTokens[j - 1]
					});
					i--;
					j--;
					continue;
				}
			}
			if (i > 0 && Math.abs(dp[i][j] - (dp[i - 1][j] + 1)) < 1e-6) {
				ops.push({ op: 'del', u: uTokens[i - 1], t: null });
				i--;
			} else {
				ops.push({ op: 'ins', u: null, t: tTokens[j - 1] });
				j--;
			}
		}
		ops.reverse();

		// Post-process 1: Detect missing apostrophe (e.g. user wrote "jai" instead of "j'" + "ai")
		const merged = [];
		for (let k = 0; k < ops.length; k++) {
			const cur = ops[k];
			const next = ops[k + 1];
			if (
				next &&
				cur.op === 'sub' &&
				next.op === 'ins' &&
				cur.t && cur.t.noSpaceAfter &&
				cur.u && next.t &&
				stripAccents(cur.u.raw) === stripAccents(cur.t.raw.replace("'", '') + next.t.raw)
			) {
				merged.push({
					op: 'elision_missing_apos',
					u: cur.u,
					t: {
						raw: cur.t.raw + next.t.raw,
						norm: (cur.t.norm + next.t.norm),
						plain: stripAccents(cur.t.raw + next.t.raw),
						noSpaceAfter: next.t.noSpaceAfter
					}
				});
				k++;
				continue;
			}
			if (
				next &&
				cur.op === 'ins' &&
				next.op === 'sub' &&
				cur.t && cur.t.noSpaceAfter &&
				next.u && next.t &&
				stripAccents(next.u.raw) === stripAccents(cur.t.raw.replace("'", '') + next.t.raw)
			) {
				merged.push({
					op: 'elision_missing_apos',
					u: next.u,
					t: {
						raw: cur.t.raw + next.t.raw,
						norm: (cur.t.norm + next.t.norm),
						plain: stripAccents(cur.t.raw + next.t.raw),
						noSpaceAfter: next.t.noSpaceAfter
					}
				});
				k++;
				continue;
			}
			merged.push(cur);
		}

		// Post-process 2: Detect moved/swapped words (a deleted word that also appears as an inserted word)
		const usedInsIdx = new Set();
		merged.forEach((op) => {
			if (op.op !== 'del') return;
			const matchIdx = merged.findIndex((other, idx) =>
				!usedInsIdx.has(idx) &&
				other.op === 'ins' &&
				other.t && op.u &&
				other.t.plain === op.u.plain
			);
			if (matchIdx !== -1) {
				usedInsIdx.add(matchIdx);
				op.op = 'move_del';
				merged[matchIdx].op = 'move_ins';
			}
		});

		return merged;
	}

	function joinDisplayTokens(parts) {
		let html = '';
		for (let i = 0; i < parts.length; i++) {
			html += parts[i].html;
			if (i < parts.length - 1 && !parts[i].noSpaceAfter) {
				html += ' ';
			}
		}
		return html;
	}

	// Pick the closest accepted answer so comparison is as fair as possible
	function pickClosestTarget(userAnswer, candidates) {
		const list = (candidates || []).filter(Boolean);
		if (list.length <= 1) return list[0] || '';
		const uNorm = stripAccents(userAnswer);
		let best = list[0];
		let bestScore = Infinity;
		list.forEach((cand) => {
			const cNorm = stripAccents(cand);
			const d = charEditDistance(uNorm, cNorm);
			if (d < bestScore) {
				bestScore = d;
				best = cand;
			}
		});
		return best;
	}

	// Main French text analysis (works for sentences, single words, cloze, dictation, reverse, French choice)
	function analyzeFrench(userAnswer, targetAnswer, acceptedList) {
		const target = pickClosestTarget(userAnswer, [targetAnswer, ...(acceptedList || [])]);
		const uTokens = tokenizeFrench(userAnswer);
		const tTokens = tokenizeFrench(target);

		if (!uTokens.length) {
			return {
				userHtml: '<span class="muted">（未輸入內容）</span>',
				targetHtml: esc(target),
				reasons: ['你尚未作答，請對照上方正確句子並跟讀一次。'],
				hasAccentOnly: false
			};
		}

		const ops = alignTokens(uTokens, tTokens);
		const userParts = [];
		const targetParts = [];

		const accentNotes = [];
		const moveWords = [];
		const elisionNotes = [];
		const auxNotes = [];
		const articleNotes = [];
		const prepNotes = [];
		const agreeNotes = [];
		const spellNotes = [];
		const wordChoiceNotes = [];
		const missingWords = [];
		const extraWords = [];

		ops.forEach((item) => {
			if (item.op === 'eq') {
				userParts.push({ html: `<span class="diff-ok">${esc(item.u.raw)}</span>`, noSpaceAfter: item.u.noSpaceAfter });
				targetParts.push({ html: `<span class="diff-ok">${esc(item.t.raw)}</span>`, noSpaceAfter: item.t.noSpaceAfter });
			} else if (item.op === 'accent') {
				const cd = diffWordChars(item.u.raw, item.t.raw);
				userParts.push({ html: `<span class="diff-accent-word">${cd.userHtml}</span>`, noSpaceAfter: item.u.noSpaceAfter });
				targetParts.push({ html: `<span class="diff-accent-word">${cd.targetHtml}</span>`, noSpaceAfter: item.t.noSpaceAfter });
				const detailStr = cd.accentDetails.length ? `（${cd.accentDetails.join('、')}）` : '';
				accentNotes.push(`「${item.u.raw}」→「${item.t.raw}」${detailStr}`);
			} else if (item.op === 'elision_missing_apos') {
				userParts.push({ html: `<span class="diff-wrong">${esc(item.u.raw)}</span>`, noSpaceAfter: item.u.noSpaceAfter });
				targetParts.push({ html: `<span class="diff-fix">${esc(item.t.raw)}</span>`, noSpaceAfter: item.t.noSpaceAfter });
				elisionNotes.push(`「${item.u.raw}」漏了省音符號，應寫成「${item.t.raw}」`);
			} else if (item.op === 'sub') {
				const uRaw = item.u.raw;
				const tRaw = item.t.raw;
				const sim = wordSimilarity(uRaw, tRaw);
				if (sim >= 0.45) {
					const cd = diffWordChars(uRaw, tRaw);
					userParts.push({ html: `<span class="diff-wrong">${cd.userHtml}</span>`, noSpaceAfter: item.u.noSpaceAfter });
					targetParts.push({ html: `<span class="diff-fix">${cd.targetHtml}</span>`, noSpaceAfter: item.t.noSpaceAfter });
				} else {
					userParts.push({ html: `<span class="diff-wrong">${esc(uRaw)}</span>`, noSpaceAfter: item.u.noSpaceAfter });
					targetParts.push({ html: `<span class="diff-fix">${esc(tRaw)}</span>`, noSpaceAfter: item.t.noSpaceAfter });
				}

				// Classify the substitution error specifically for French learners
				if (isElisionPair(item.u.norm, item.t.norm)) {
					if (item.t.norm.endsWith("'")) {
						elisionNotes.push(`「${uRaw}」後面遇到母音或啞音 h，應縮寫為「${tRaw}」`);
					} else {
						elisionNotes.push(`「${uRaw}」在此不需縮寫，應寫成「${tRaw}」`);
					}
				} else if (isAuxMismatch(item.u.norm, item.t.norm)) {
					const targetIsEtre = ETRE_FORMS.has(item.t.norm);
					auxNotes.push(`「${uRaw}」應改為「${tRaw}」（${targetIsEtre ? '此動詞／反身動詞需搭配 être' : '此動詞需搭配 avoir'}）`);
				} else if (ARTICLES.has(item.u.norm) && ARTICLES.has(item.t.norm)) {
					articleNotes.push(`「${uRaw}」應為「${tRaw}」`);
				} else if (PREPOSITIONS.has(item.u.norm) && PREPOSITIONS.has(item.t.norm)) {
					prepNotes.push(`「${uRaw}」應為「${tRaw}」`);
				} else {
					const agr = isAgreementDiff(item.u.norm, item.t.norm);
					if (agr && !PRONOUNS.has(item.t.norm)) {
						agreeNotes.push(
							agr.type === 'missing'
								? `「${uRaw}」應改為「${tRaw}」（字尾少了「${agr.suf}」，留意陰陽性／單複數配合或動詞字尾）`
								: `「${uRaw}」應改為「${tRaw}」（字尾多了「${agr.suf}」，留意陰陽性／單複數配合）`
						);
					} else if (sim >= 0.45) {
						const cd = diffWordChars(uRaw, tRaw);
						let hint = '';
						if (cd.accentDetails.length && !cd.missingChars.length && !cd.extraChars.length) {
							hint = `（留意重音：${cd.accentDetails.join('、')}）`;
						} else if (cd.missingChars.length && !cd.extraChars.length && cd.missingChars.length <= 2) {
							hint = `（少了字母「${cd.missingChars.join('')}」）`;
						} else if (cd.extraChars.length && !cd.missingChars.length && cd.extraChars.length <= 2) {
							hint = `（多寫了字母「${cd.extraChars.join('')}」）`;
						}
						spellNotes.push(`「${uRaw}」應為「${tRaw}」${hint}`);
					} else {
						wordChoiceNotes.push(`「${uRaw}」應為「${tRaw}」`);
					}
				}
			} else if (item.op === 'move_del') {
				userParts.push({ html: `<span class="diff-move">${esc(item.u.raw)}</span>`, noSpaceAfter: item.u.noSpaceAfter });
				if (!moveWords.includes(item.u.raw)) moveWords.push(item.u.raw);
			} else if (item.op === 'move_ins') {
				targetParts.push({ html: `<span class="diff-move-target">${esc(item.t.raw)}</span>`, noSpaceAfter: item.t.noSpaceAfter });
			} else if (item.op === 'del') {
				userParts.push({ html: `<del class="diff-del">${esc(item.u.raw)}</del>`, noSpaceAfter: item.u.noSpaceAfter });
				extraWords.push(item.u.raw);
			} else if (item.op === 'ins') {
				targetParts.push({ html: `<span class="diff-ins">${esc(item.t.raw)}</span>`, noSpaceAfter: item.t.noSpaceAfter });
				missingWords.push(item.t.raw);
			}
		});

		const reasons = [];

		if (moveWords.length) {
			reasons.push(`🔀 語序位置不對：${moveWords.slice(0, 3).map(w => `「${w}」`).join('、')} 放錯位置了（請對照下方虛線標示的正確位置）`);
		}
		if (auxNotes.length) {
			reasons.push(`🔧 助動詞用錯：${auxNotes.slice(0, 2).join('；')}`);
		}
		if (elisionNotes.length) {
			reasons.push(`✂️ 省音縮寫（élision）：${elisionNotes.slice(0, 2).join('；')}`);
		}
		if (articleNotes.length) {
			reasons.push(`⚖️ 冠詞／陰陽性或限定詞有誤：${articleNotes.slice(0, 3).join('、')}`);
		}
		if (prepNotes.length) {
			reasons.push(`🧭 介系詞搭配有誤：${prepNotes.slice(0, 3).join('、')}`);
		}
		if (agreeNotes.length) {
			reasons.push(`🏷️ 字尾配合／動詞變化：${agreeNotes.slice(0, 2).join('；')}`);
		}
		if (spellNotes.length) {
			reasons.push(`✏️ 拼字或動詞變化有誤：${spellNotes.slice(0, 3).join('、')}`);
		}
		if (accentNotes.length) {
			reasons.push(`🔤 重音／特殊符號差異：${accentNotes.slice(0, 3).join('、')}`);
		}
		if (wordChoiceNotes.length) {
			reasons.push(`🔁 用詞不同：${wordChoiceNotes.slice(0, 3).join('、')}`);
		}
		if (missingWords.length) {
			const hasNeg = missingWords.some(w => NEGATIONS.has(w.toLowerCase()));
			const hasArt = missingWords.some(w => ARTICLES.has(w.toLowerCase()));
			const hasPrep = missingWords.some(w => PREPOSITIONS.has(w.toLowerCase()));
			let hint = '';
			if (hasNeg) hint = '（注意法文否定結構 ne...pas／jamais）';
			else if (hasArt) hint = '（法文名詞前通常不可省略冠詞）';
			else if (hasPrep) hint = '（注意動詞或名詞後的介系詞）';
			reasons.push(`➖ 漏寫了單字：${missingWords.slice(0, 4).map(w => `「${w}」`).join('、')}${missingWords.length > 4 ? ' 等' : ''}${hint}`);
		}
		if (extraWords.length) {
			const tNorms = new Set(tTokens.map(t => t.norm));
			const hasDoubleNeg = extraWords.some(w => w.toLowerCase() === 'pas') && (tNorms.has('jamais') || tNorms.has('plus') || tNorms.has('rien') || tNorms.has('personne'));
			const extraHint = hasDoubleNeg ? '（已有 jamais／plus／rien 等否定詞時，不可再加 pas）' : '';
			reasons.push(`➕ 多寫了單字：${extraWords.slice(0, 4).map(w => `「${w}」`).join('、')}${extraWords.length > 4 ? ' 等' : ''}${extraHint}`);
		}

		if (!reasons.length) {
			reasons.push('📝 你的答案與正確答案有細節差異，請逐字對照上方標示。');
		}

		const hasAccentOnly =
			accentNotes.length > 0 &&
			!moveWords.length && !auxNotes.length && !elisionNotes.length &&
			!articleNotes.length && !prepNotes.length && !agreeNotes.length &&
			!spellNotes.length && !wordChoiceNotes.length &&
			!missingWords.length && !extraWords.length;

		return {
			userHtml: joinDisplayTokens(userParts),
			targetHtml: joinDisplayTokens(targetParts),
			reasons: reasons.slice(0, 5),
			hasAccentOnly
		};
	}

	// Render a clean comparison card for quiz feedback boxes
	// Options: { userAnswer, correctAnswer, accepted, mode, userLabel, correctLabel, compact }
	function renderComparisonHtml(opts) {
		const userAnswer = String(opts.userAnswer || '').trim();
		const correctAnswer = String(opts.correctAnswer || '').trim();
		const mode = opts.mode || 'french'; // 'french' | 'meaning' | 'accent_only'
		const userLabel = opts.userLabel || '你的作答';
		const correctLabel = opts.correctLabel || '正確答案';
		const compact = !!opts.compact;

		if (!userAnswer) return '';

		// Meaning comparison (e.g. Listening / Reading Chinese options)
		if (mode === 'meaning' || (hasCJK(userAnswer) && hasCJK(correctAnswer))) {
			return `
				<div class="diff-panel ${compact ? 'is-compact' : ''}">
					<div class="diff-row diff-row-user">
						<span class="diff-tag diff-tag-bad">❌ ${esc(userLabel)}</span>
						<span class="diff-text"><span class="diff-wrong">${esc(userAnswer)}</span></span>
					</div>
					<div class="diff-row diff-row-correct">
						<span class="diff-tag diff-tag-ok">✅ ${esc(correctLabel)}</span>
						<span class="diff-text"><span class="diff-fix">${esc(correctAnswer)}</span></span>
					</div>
				</div>
			`;
		}

		const analysis = analyzeFrench(userAnswer, correctAnswer, opts.accepted);

		// Accent-only reminder (when answer was accepted with a gentle accent warning)
		if (mode === 'accent_only') {
			return `
				<div class="diff-panel is-accent-warn ${compact ? 'is-compact' : ''}">
					<div class="diff-row diff-row-user">
						<span class="diff-tag diff-tag-warn">✍️ ${esc(userLabel)}</span>
						<span class="diff-text">${analysis.userHtml}</span>
					</div>
					<div class="diff-row diff-row-correct">
						<span class="diff-tag diff-tag-ok">✅ 標準重音</span>
						<span class="diff-text">${analysis.targetHtml}</span>
					</div>
					${analysis.reasons.length ? `
						<div class="diff-reasons">
							<div class="diff-reasons-title">🔎 重音提醒：</div>
							<ul>${analysis.reasons.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
						</div>
					` : ''}
				</div>
			`;
		}

		return `
			<div class="diff-panel ${compact ? 'is-compact' : ''}">
				<div class="diff-row diff-row-user">
					<span class="diff-tag diff-tag-bad">❌ ${esc(userLabel)}</span>
					<span class="diff-text">${analysis.userHtml}</span>
				</div>
				<div class="diff-row diff-row-correct">
					<span class="diff-tag diff-tag-ok">✅ ${esc(correctLabel)}</span>
					<span class="diff-text">${analysis.targetHtml}</span>
				</div>
				${analysis.reasons.length ? `
					<div class="diff-reasons">
						<div class="diff-reasons-title">🔎 錯在哪裡：</div>
						<ul>${analysis.reasons.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
					</div>
				` : ''}
			</div>
		`;
	}

	// Analyze an in-progress Word-Order attempt WITHOUT spoiling the entire answer
	function analyzeOrderAttempt(chosenWords, expectedWords) {
		const exp = (expectedWords || []).slice();
		const chosen = (chosenWords || []).slice();
		const statuses = chosen.map((w, i) => {
			if (i < exp.length && normExact(w) === normExact(exp[i])) return 'ok';
			return 'wrong';
		});

		let correctPosCount = 0;
		let firstWrongIdx = -1;
		statuses.forEach((st, i) => {
			if (st === 'ok') correctPosCount++;
			else if (firstWrongIdx === -1) firstWrongIdx = i;
		});

		const missingCount = Math.max(0, exp.length - chosen.length);
		const reasons = [];

		if (firstWrongIdx !== -1) {
			const wrongWord = chosen[firstWrongIdx];
			// Find where this word actually belongs (first unused matching slot in exp)
			const actualIdx = exp.findIndex((ew, idx) => normExact(ew) === normExact(wrongWord) && statuses[idx] !== 'ok');
			let posHint = '';
			if (actualIdx !== -1) {
				if (actualIdx > firstWrongIdx) posHint = '（這個字應該放在更後面）';
				else if (actualIdx < firstWrongIdx) posHint = '（這個字應該放在更前面）';
			}
			reasons.push(
				firstWrongIdx === 0
					? `🔀 第 1 個字位置不對：你放了「${wrongWord}」${posHint}`
					: `🔀 前 ${firstWrongIdx} 個字位置正確，從第 ${firstWrongIdx + 1} 個字「${wrongWord}」開始順序不對${posHint}`
			);
		}
		if (missingCount > 0) {
			reasons.push(`➖ 還少了 ${missingCount} 個單字尚未放入句子`);
		}
		const wrongCount = chosen.length - correctPosCount;
		if (wrongCount > 1) {
			reasons.push(`📍 共有 ${wrongCount} 個單字目前不在正確位置（已標示為紅色），點上方紅色單字可個別退回重排`);
		}

		const previewHtml = chosen.map((w, i) =>
			statuses[i] === 'ok'
				? `<span class="diff-order-ok">${esc(w)}</span>`
				: `<span class="diff-order-bad">${esc(w)}</span>`
		).join(' ');

		return {
			statuses,
			correctPosCount,
			missingCount,
			firstWrongIdx,
			previewHtml,
			reasons
		};
	}

	window.AnswerDiff = {
		analyzeFrench,
		renderComparisonHtml,
		analyzeOrderAttempt
	};
})();
