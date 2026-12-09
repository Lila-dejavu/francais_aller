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

			// Prefer natural French voices in descending quality order
			const preferred = [
				v => /denise|henri|vivienne|alain/i.test(v.name) && /online|natural/i.test(v.name),
				v => /google\s+fran/i.test(v.name),
				v => /thomas|am[eé]lie|audrey|aurelie/i.test(v.name),
				v => (v.lang || '').toLowerCase() === 'fr-fr',
				v => true
			];
			for (const pred of preferred) {
				const match = frVoices.find(pred);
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

			if (!this.selectedVoice) this._pickFrenchVoice();
			try {
				this.synth.cancel();
				const utter = new SpeechSynthesisUtterance(clean);
				utter.lang = 'fr-FR';
				if (this.selectedVoice) utter.voice = this.selectedVoice;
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
