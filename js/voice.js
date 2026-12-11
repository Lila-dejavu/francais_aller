// ===== Fast, Non-Blocking French Voice Engine =====
(function () {
	'use strict';

	const VoiceEngine = {
		synth: (typeof window !== 'undefined' && 'speechSynthesis' in window) ? window.speechSynthesis : null,
		selectedVoice: null,
		rate: 0.9,
		autoPlay: true,
		_ready: false,

		init(settings) {
			if (settings) {
				if (typeof settings.rate === 'number') this.rate = settings.rate;
				if (typeof settings.autoPlay === 'boolean') this.autoPlay = settings.autoPlay;
			}
			if (!this.synth) return;
			this._pickFrenchVoice();
			if (typeof this.synth.onvoiceschanged !== 'undefined') {
				this.synth.onvoiceschanged = () => this._pickFrenchVoice();
			}
		},

		_pickFrenchVoice() {
			if (!this.synth) return null;
			const voices = this.synth.getVoices() || [];
			if (!voices.length) return null;
			const frVoices = voices.filter(v => (v.lang || '').toLowerCase().startsWith('fr'));
			if (!frVoices.length) return null;

			const isFrFR = v => (v.lang || '').toLowerCase().replace('_', '-') === 'fr-fr';
			const isNatural = v => /online|natural|neural|premium|enhanced/i.test(v.name);
			const isNovelty = v => /\b(eddy|reed|rocko|grandpa|grandma|flo|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox)\b/i.test(v.name);
			const isMale = v => /(\b(thomas|henri|alain|paul|daniel|nicolas|jacques|remy|r[eé]my|claude|jerome|j[eé]r[oô]me|maurice|antoine|jean|mathieu|fabrice|gerard|g[eé]rard|thierry|sylvain|guillaume|male|homme)\b|r[eé]mymultilingual|fr-fr-x-fr[bd])/i.test(v.name);
			const isFemaleName = v => /(\b(denise|vivienne|brigitte|celeste|c[eé]leste|coralie|eloise|[eé]lo[iï]se|josephine|jos[eé]phine|yvette|audrey|aur[eé]lie|aurelie|marie|virginie|hortense|julie|c[eé]line|celine|l[eé]a|chlo[eé]|camille|claire|sophie|margaux|manon|pauline|nathalie|am[eé]lie|amelie|sylvie|charline|ariane|caroline|female|femme)\b|viviennemultilingual|fr-fr-x-fr[ac])/i.test(v.name);

			const usable = frVoices.filter(v => !isNovelty(v));
			const pool = usable.length ? usable : frVoices;

			// Strictly prioritize natural female French voices (fr-FR first, then other French female voices)
			const preferred = [
				v => isFrFR(v) && isFemaleName(v) && isNatural(v),
				v => isFrFR(v) && /google\s+fran/i.test(v.name) && !isMale(v),
				v => isFrFR(v) && isFemaleName(v),
				v => isFemaleName(v) && isNatural(v),
				v => isFemaleName(v),
				v => isFrFR(v) && !isMale(v) && isNatural(v),
				v => isFrFR(v) && !isMale(v),
				v => !isMale(v),
				v => isFrFR(v),
				v => true
			];

			for (const pred of preferred) {
				const match = pool.find(pred);
				if (match) {
					this.selectedVoice = match;
					this._ready = true;
					return match;
				}
			}
			return null;
		},

		cleanForSpeech(text) {
			return String(text || '')
				.replace(/\(e\)/gi, '')
				.replace(/\([^)]*\)/g, '')
				.replace(/[_*#`]/g, '')
				.replace(/\s+/g, ' ')
				.trim();
		},

		speak(text, opts = {}) {
			if (!this.synth || !text) return false;
			const clean = this.cleanForSpeech(text);
			if (!clean) return false;

			// Re-pick if voices loaded lazily or no voice picked yet
			if (!this.selectedVoice) this._pickFrenchVoice();
			try {
				this.synth.cancel();
				const utter = new SpeechSynthesisUtterance(clean);
				if (this.selectedVoice) {
					utter.voice = this.selectedVoice;
					utter.lang = this.selectedVoice.lang || 'fr-FR';
				} else {
					utter.lang = 'fr-FR';
				}
				utter.rate = typeof opts.rate === 'number' ? opts.rate : this.rate;
				utter.pitch = 1.0;
				if (typeof opts.onEnd === 'function') {
					utter.onend = opts.onEnd;
					utter.onerror = opts.onEnd;
				}
				this.synth.speak(utter);
				return true;
			} catch (e) {
				return false;
			}
		},

		stop() {
			if (this.synth) {
				try { this.synth.cancel(); } catch (e) {}
			}
		},

		setRate(val) {
			const r = Math.max(0.6, Math.min(1.25, parseFloat(val) || 0.9));
			this.rate = Math.round(r * 100) / 100;
			return this.rate;
		},

		getVoiceLabel() {
			if (!this.synth) return '瀏覽器不支援語音';
			if (!this.selectedVoice) this._pickFrenchVoice();
			return this.selectedVoice ? `${this.selectedVoice.name} (${this.selectedVoice.lang})` : '系統預設 fr-FR';
		}
	};

	window.VoiceEngine = VoiceEngine;
})();
