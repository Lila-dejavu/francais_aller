// ===== Cap DELF B1 Curriculum — Part 2: Phase 3 (B1 Core Grammar) & Phase 4 (B1 Exam Themes) =====
// Units 13 to 24: Opinion, Subjunctive, Reported Speech, Passive, Negotiation & 6 Official DELF B1 Themes
(function () {
	'use strict';

	window.CURRICULUM_PART2 = [
		// ==================== UNIT 13 ====================
		{
			id: 'u13', phase: 3, num: 13, level: 'B1',
			title: '明確表達立場與觀點（B1 核心）',
			frTitle: 'Donner et défendre son opinion',
			goal: '用多樣化的 B1 觀點句型開場、舉例與下結論，不再只會說 Je pense que',
			lesson: {
				grammar: 'DELF B1 寫作與口說第三部分的核心就是「清楚表達並論證自己的立場」：\n• 提出觀點：À mon avis / Selon moi / Quant à moi（依我之見）、Je suis convaincu(e) que（我深信…）\n• 條理展開：Tout d\'abord（首先）、De plus / En outre（此外）、Par exemple（例如）\n• 總結：En conclusion / Pour conclure（總結來說）\n⚠️ 注意：肯定句 Je pense que / Je crois que 後面接「直陳式」；否定句才接虛擬式（下單元會練）！',
				examples: [
					{ fr: "À mon avis, l'apprentissage des langues ouvre l'esprit.", zh: '依我之見，學習語言能開闊視野。' },
					{ fr: "Tout d'abord, cette mesure permet d'économiser de l'énergie.", zh: '首先，這項措施能節省能源。' },
					{ fr: "En conclusion, je suis convaincue que nous devons agir ensemble.", zh: '總結來說，我深信我們必須攜手行動。' }
				],
				dialogue: [
					{ sp: 'Examinateur', fr: "Que pensez-vous des cours en ligne ?", zh: '您對線上課程有什麼看法？' },
					{ sp: 'Lin', fr: "Selon moi, c'est très pratique ; de plus, chacun peut avancer à son rythme.", zh: '依我之見非常方便；此外，每個人都能照自己的步調學習。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '寫作時要補充第二個支持論點，哪一個連接詞最道地？',
					fr: "De plus, les transports en commun réduisent la pollution.",
					zh: '此外，大眾運輸能減少污染。',
					options: [
						"De plus, les transports en commun réduisent la pollution.",
						"En conclusion, les transports en commun réduisent la pollution.",
						"À cause de, les transports en commun réduisent la pollution.",
						"Malgré, les transports en commun réduisent la pollution."
					],
					answer: "De plus, les transports en commun réduisent la pollution.",
					tip: 'De plus / En outre = 此外（補充同方向論點），是 B1 段落銜接必備！'
				},
				{
					type: 'choice',
					prompt: '「依我之見，這項新規定對居民非常有利。」（注意介系詞！）',
					fr: "À mon avis, cette nouvelle règle est très utile pour les habitants.",
					zh: '依我之見，這項新規定對居民非常有用。',
					options: [
						"À mon avis, cette nouvelle règle est très utile pour les habitants.",
						"Dans mon avis, cette nouvelle règle est très utile pour les habitants.",
						"Pour mon avis, cette nouvelle règle est très utile pour les habitants.",
						"Selon mon avis, cette nouvelle règle est très utile pour les habitants."
					],
					answer: "À mon avis, cette nouvelle règle est très utile pour les habitants.",
					tip: '小心英文干擾（in my opinion）！法文永遠說 À mon avis 或 Selon moi（不說 *dans mon avis / *selon mon avis）！'
				},
				{
					type: 'listen',
					prompt: '聽這段 B1 論點，說話者最主要想強調什麼？',
					fr: "Je suis tout à fait d'accord avec cette idée : en effet, elle favorise la solidarité entre voisins.",
					zh: '我完全贊成這個點子：確實，它能促進鄰居之間的互助。',
					options: ['贊成，因為能促進鄰里互助', '反對，因為太花錢', '覺得跟鄰居無關', '認為這項計畫太晚實施'],
					answer: '贊成，因為能促進鄰里互助',
					tip: 'en effet = 確實如此（用來引出支持前句的理由，考官超愛看到這個詞！）。'
				},
				{
					type: 'order',
					prompt: '重組法文：「總結來說，我認為我們應該保護自然。」',
					fr: "En conclusion, je pense que nous devons protéger la nature.",
					zh: '總結來說，我認為我們應該保護自然。',
					words: ['En', 'conclusion,', 'je', 'pense', 'que', 'nous', 'devons', 'protéger', 'la', 'nature.'],
					answer: "En conclusion, je pense que nous devons protéger la nature.",
					tip: 'En conclusion 放最後一段開頭，讓整篇文章結構滿分！'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「我完全同意你的看法。」',
					fr: "Je suis tout à fait d'accord avec toi.",
					zh: '我完全同意你。',
					answer: "Je suis tout à fait d'accord avec toi.",
					tip: 'tout à fait = 完全地；être d\'accord avec = 同意某人。'
				}
			]
		},

		// ==================== UNIT 14 ====================
		{
			id: 'u14', phase: 3, num: 14, level: 'B1',
			title: '虛擬式入門：必要性、願望與情感',
			frTitle: 'Le subjonctif présent (1) : obligation et sentiments',
			goal: '在 il faut que / je veux que / je suis content(e) que 後自然用出正確虛擬式',
			lesson: {
				grammar: '虛擬式（Subjonctif）是 DELF B1 最亮眼的加分文法！當主句表達「必要、願望、情感」且前後主詞不同時使用：\n• 構成：取現在式 ils 的詞幹 + -e, -es, -e, -ions, -iez, -ent\n• 必背 5 大高頻不規則：être → sois/soit, avoir → aie/ait, faire → fasse, aller → aille, pouvoir → puisse\n• 最常用句型：Il faut que + subj.（必須…）、Je voudrais que + subj.（我希望…）、Je suis ravi(e) que + subj.（我很高興…）。',
				examples: [
					{ fr: "Il faut que nous fassions attention à notre consommation d'eau.", zh: '我們必須注意用水量。' },
					{ fr: "Je suis vraiment contente que tu viennes à mon anniversaire !", zh: '我真高興你能來我的生日派對！' },
					{ fr: "Il est important que les enfants puissent jouer dehors.", zh: '讓孩子們能在戶外玩耍是很重要的。' }
				],
				dialogue: [
					{ sp: 'Claire', fr: "Tu crois qu'on va réussir à finir avant vendredi ?", zh: '你覺得我們週五前做得完嗎？' },
					{ sp: 'Lin', fr: "Oui, mais il faut que tout le monde soit organisé dès aujourd'hui.", zh: '可以，但從今天起每個人都必須有條理。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「市政府必須採取具體行動。」(faire 的虛擬式)',
					fr: "Il faut que la mairie fasse quelque chose de concret.",
					zh: '市政府必須採取具體行動。',
					options: [
						"Il faut que la mairie fasse quelque chose de concret.",
						"Il faut que la mairie fait quelque chose de concret.",
						"Il faut que la mairie fera quelque chose de concret.",
						"Il faut que la mairie faisse quelque chose de concret."
					],
					answer: "Il faut que la mairie fasse quelque chose de concret.",
					tip: 'Il faut que 永遠觸發虛擬式！faire 的虛擬式是不規則詞幹 fass- → qu\'elle fasse。'
				},
				{
					type: 'choice',
					prompt: '「我很遺憾他不能來。」(pouvoir 的虛擬式)',
					fr: "Je suis désolée qu'il ne puisse pas venir.",
					zh: '我很遺憾他不能來。',
					options: [
						"Je suis désolée qu'il ne puisse pas venir.",
						"Je suis désolée qu'il ne peut pas venir.",
						"Je suis désolée qu'il ne pourra pas venir.",
						"Je suis désolée qu'il ne pouve pas venir."
					],
					answer: "Je suis désolée qu'il ne puisse pas venir.",
					tip: '情感句（être désolé que）後接虛擬式；pouvoir → qu\'il puisse。'
				},
				{
					type: 'choice',
					prompt: '「大家都準備好是非常重要的。」(être 的虛擬式)',
					fr: "Il est essentiel que chacun soit prêt.",
					zh: '每個人都準備好至關重要。',
					options: [
						"Il est essentiel que chacun soit prêt.",
						"Il est essentiel que chacun est prêt.",
						"Il est essentiel que chacun sera prêt.",
						"Il est essentiel que chacun soie prêt."
					],
					answer: "Il est essentiel que chacun soit prêt.",
					tip: 'Il est essentiel / important que + 虛擬式；être → qu\'il/elle soit。'
				},
				{
					type: 'order',
					prompt: '重組法文：「你必須今天去郵局。」',
					fr: "Il faut que tu ailles à la poste aujourd'hui.",
					zh: '你必須今天去郵局。',
					words: ['Il', 'faut', 'que', 'tu', 'ailles', 'à', 'la', 'poste', "aujourd'hui."],
					answer: "Il faut que tu ailles à la poste aujourd'hui.",
					tip: 'aller 的虛擬式 → que tu ailles！'
				},
				{
					type: 'listen',
					prompt: '聽音檔，說話者對朋友有什麼期待？',
					fr: "J'aimerais vraiment que tu aies confiance en toi pour l'examen.",
					zh: '我真心希望你對考試有信心。',
					options: ['希望對方對考試有信心', '希望對方幫他報名考試', '認為考試太簡單了', '建議對方明年再考'],
					answer: '希望對方對考試有信心',
					tip: 'avoir 的虛擬式：que tu aies（avoir confiance en soi = 對自己有信心）。'
				}
			]
		},

		// ==================== UNIT 15 ====================
		{
			id: 'u15', phase: 3, num: 15, level: 'B1',
			title: '虛擬式進階：懷疑、讓步與進階連接詞',
			frTitle: 'Le subjonctif (2) : doute et bien que',
			goal: '掌握 bien que / pour que / avant que / je ne pense pas que，讓寫作直衝高分',
			lesson: {
				grammar: '這些 B1 黃金連接詞後面「必接虛擬式」，一篇 160 字作文只要正確用出 2 個就能讓考官眼前一亮：\n• bien que（雖然、儘管）→ Bien qu\'il fasse froid, je sors.\n• pour que / afin que（為了讓[別人]…）→ J\'explique clairement pour que tu comprennes.\n• avant que（在…之前）→ Appelle-moi avant que tu partes.\n• 否定觀點：Je ne pense pas que ce soit une bonne idée.（懷疑／不確定 → 用虛擬式！）',
				examples: [
					{ fr: "Bien que le français soit parfois difficile, j'adore cette langue.", zh: '雖然法文有時很難，但我很愛這門語言。' },
					{ fr: "Je ne pense pas que cette loi résolve tous les problèmes.", zh: '我不認為這項法律能解決所有問題。' },
					{ fr: "Nous organisons une réunion pour que chacun puisse s'exprimer.", zh: '我們舉辦會議以讓每個人都能發表意見。' }
				],
				dialogue: [
					{ sp: 'Marc', fr: "Tu penses qu'il va accepter notre proposition ?", zh: '你覺得他會接受我們的提案嗎？' },
					{ sp: 'Lin', fr: "Franchement, je ne crois pas qu'il soit d'accord tout de suite, bien que l'idée soit bonne.", zh: '老實說，我不覺得他會立刻同意，雖然這點子不錯。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「我不認為這是個好主意。」（否定觀點觸發虛擬式）',
					fr: "Je ne pense pas que ce soit une bonne idée.",
					zh: '我不認為這是個好主意。',
					options: [
						"Je ne pense pas que ce soit une bonne idée.",
						"Je ne pense pas que c'est une bonne idée.",
						"Je ne pense pas que ce sera une bonne idée.",
						"Je ne pense pas que ce était une bonne idée."
					],
					answer: "Je ne pense pas que ce soit une bonne idée.",
					tip: '口訣：Je pense que + 直陳式 (c\'est)；Je ne pense pas que + 虛擬式 (ce soit)！'
				},
				{
					type: 'choice',
					prompt: '「雖然他時間不多，他還是常幫忙朋友。」',
					fr: "Bien qu'il ait peu de temps, il aide toujours ses amis.",
					zh: '雖然他時間很少，他總是幫助朋友。',
					options: [
						"Bien qu'il ait peu de temps, il aide toujours ses amis.",
						"Bien qu'il a peu de temps, il aide toujours ses amis.",
						"Malgré qu'il a peu de temps, il aide toujours ses amis.",
						"Parce qu'il ait peu de temps, il aide toujours ses amis."
					],
					answer: "Bien qu'il ait peu de temps, il aide toujours ses amis.",
					tip: 'Bien que + 虛擬式（avoir → qu\'il ait）完美取代錯誤的 *malgré que！'
				},
				{
					type: 'choice',
					prompt: '「我把細節寫清楚，好讓你更容易理解。」（前後主詞不同！）',
					fr: "J'explique bien les détails pour que tu comprennes mieux.",
					zh: '我解釋清楚細節以便你更理解。',
					options: [
						"J'explique bien les détails pour que tu comprennes mieux.",
						"J'explique bien les détails pour comprendre mieux.",
						"J'explique bien les détails pour que tu comprends mieux.",
						"J'explique bien les détails afin de tu comprennes mieux."
					],
					answer: "J'explique bien les détails pour que tu comprennes mieux.",
					tip: '主詞相同用 pour + 原形動詞；主詞不同（je → tu）必用 pour que + 虛擬式（comprennes）！'
				},
				{
					type: 'order',
					prompt: '重組法文：「雖然很貴，這台腳踏車非常耐用。」',
					fr: "Bien qu'il soit cher, ce vélo est très solide.",
					zh: '雖然很貴，這台腳踏車非常堅固。',
					words: ['Bien', "qu'il", 'soit', 'cher,', 'ce', 'vélo', 'est', 'très', 'solide.'],
					answer: "Bien qu'il soit cher, ce vélo est très solide.",
					tip: 'Bien que 放句首接虛擬式，後面主句正常用直陳式。'
				},
				{
					type: 'dictation',
					prompt: '聽寫（DELF B1 寫作萬用句）：「我不認為這是真的。」',
					fr: "Je ne crois pas que ce soit vrai.",
					zh: '我不相信這是真的。',
					answer: "Je ne crois pas que ce soit vrai.",
					tip: 'Je ne crois pas que + ce soit（虛擬式）。'
				}
			]
		},

		// ==================== UNIT 16 ====================
		{
			id: 'u16', phase: 3, num: 16, level: 'B1',
			title: '轉述他人的話（間接引語）',
			frTitle: 'Rapporter les paroles : le discours indirect',
			goal: '流利轉述老闆、朋友或文章的話（il m\'a dit que / elle m\'a demandé si / de）',
			lesson: {
				grammar: '在法國職場回報進度或寫 DELF 信件時，常需要轉述別人的話：\n• 陳述句：Il dit que... / Il m\'a dit que...\n• 是非問句：Elle me demande si...（不是 *que！）\n• 命令／要求：Le médecin m\'a conseillé de + 原形動詞（叫我做…）\n• 過去時態一致：當主句是過去式（a dit），裡面的現在式往後退成 Imparfait！（"Je suis prêt" → Il a dit qu\'il était prêt.）',
				examples: [
					{ fr: "Mon collègue m'a dit qu'il travaillait de chez lui aujourd'hui.", zh: '我同事跟我說他今天在家工作。' },
					{ fr: "La réceptionniste m'a demandé si j'avais une pièce d'identité.", zh: '櫃檯問我是否帶了身分證件。' },
					{ fr: "Le médecin m'a conseillé de boire beaucoup d'eau.", zh: '醫生建議我多喝水。' }
				],
				dialogue: [
					{ sp: 'Paul', fr: "Qu'est-ce que le propriétaire t'a répondu ?", zh: '房東回覆你什麼？' },
					{ sp: 'Lin', fr: "Il m'a dit qu'un technicien viendrait demain et il m'a demandé de rester chez moi le matin.", zh: '他說技師明天會來，並請我早上待在家。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '轉述是非問句：他問我「你講法文嗎？」→ Il m\'a demandé...',
					fr: "Il m'a demandé si je parlais français.",
					zh: '他問我會不會說法文。',
					options: [
						"Il m'a demandé si je parlais français.",
						"Il m'a demandé que je parlais français.",
						"Il m'a demandé est-ce que je parle français.",
						"Il m'a demandé de je parle français."
					],
					answer: "Il m'a demandé si je parlais français.",
					tip: '是非問句轉間接引語用 si（是否），且主句為過去式時 parle 退為 Imparfait → parlais！'
				},
				{
					type: 'choice',
					prompt: '轉述要求：醫生告訴我「多休息！」→ Le médecin m\'a dit...',
					fr: "Le médecin m'a dit de me reposer davantage.",
					zh: '醫生叫我多休息。',
					options: [
						"Le médecin m'a dit de me reposer davantage.",
						"Le médecin m'a dit que me reposer davantage.",
						"Le médecin m'a dit si je me repose davantage.",
						"Le médecin m'a dit à me reposer davantage."
					],
					answer: "Le médecin m'a dit de me reposer davantage.",
					tip: '命令句轉間接引語超簡單：dire / demander / conseiller + DE + 原形動詞！'
				},
				{
					type: 'listen',
					prompt: '聽這段轉述，房東承諾了什麼？',
					fr: "Le propriétaire m'a assuré qu'il réglerait le problème avant la fin de la semaine.",
					zh: '房東向我保證他會在週末前解決這個問題。',
					options: ['週末前會解決問題', '要提高下個月房租', '無法修理需要搬家', '下個月才派人來'],
					answer: '週末前會解決問題',
					tip: '主句過去式（a assuré）時，原本的未來式（réglera）會變成條件式（réglerait）！'
				},
				{
					type: 'order',
					prompt: '重組法文：「她問我是否需要幫忙。」',
					fr: "Elle m'a demandé si j'avais besoin d'aide.",
					zh: '她問我是否需要幫忙。',
					words: ['Elle', "m'a", 'demandé', 'si', "j'avais", 'besoin', "d'aide."],
					answer: "Elle m'a demandé si j'avais besoin d'aide.",
					tip: 'demander si + Imparfait（avais）。'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「他跟我說他很忙。」',
					fr: "Il m'a dit qu'il était très occupé.",
					zh: '他跟我說他當時很忙。',
					answer: "Il m'a dit qu'il était très occupé.",
					tip: '主句過去式 a dit → 內文 est 變 était。'
				}
			]
		},

		// ==================== UNIT 17 ====================
		{
			id: 'u17', phase: 3, num: 17, level: 'B1',
			title: '新聞、公告與被動語態',
			frTitle: 'La voix passive et les annonces',
			goal: '輕鬆看懂法國新聞標題、市政府公告與 DELF B1 閱讀文章的被動結構',
			lesson: {
				grammar: 'DELF B1 閱讀測驗（新聞、海報、公文）充滿被動語態：\n• 結構：être（依時態變化）+ 過去分詞（隨主詞性數變化！）+ par（被…）\n• 例：Cette exposition est organisée par la mairie.（這場展覽由市政府主辦）\n• 過去被動：Une nouvelle loi a été votée.（一項新法已通過）\n• 法國口語小秘訣：想避免太重的被動句，常改用泛指主詞 on（On a fermé la rue = 這條街被封閉了）。',
				examples: [
					{ fr: "Le festival est organisé chaque été par des bénévoles.", zh: '這場藝術節每年夏天由志工籌辦。' },
					{ fr: "La bibliothèque sera fermée lundi pour travaux.", zh: '圖書館週一因施工將暫停開放。' },
					{ fr: "De nombreux arbres ont été plantés dans le quartier.", zh: '街區裡種了許多樹木。' }
				],
				dialogue: [
					{ sp: 'Claire', fr: "Tu sais pourquoi la place est fermée aujourd'hui ?", zh: '你知道廣場今天為什麼封起來嗎？' },
					{ sp: 'Lin', fr: "Oui, un marché bio y est installé tous les mercredis matin !", zh: '知道，每週三早上那裡都會設有機市集！' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「這場音樂會由市政府主辦。」（注意陰性主詞性數配合！）',
					fr: "Cette soirée musicale est organisée par la mairie.",
					zh: '這場音樂晚會由市政府主辦。',
					options: [
						"Cette soirée musicale est organisée par la mairie.",
						"Cette soirée musicale est organisé par la mairie.",
						"Cette soirée musicale a organisée par la mairie.",
						"Cette soirée musicale est organiser par la mairie."
					],
					answer: "Cette soirée musicale est organisée par la mairie.",
					tip: 'soirée 是陰性單數，被動助動詞是 être，過去分詞要加 -e → organisée！'
				},
				{
					type: 'choice',
					prompt: '「去年在市中心建了一座新公園。」（過去被動）',
					fr: "Un nouveau parc a été créé en centre-ville l'an dernier.",
					zh: '去年在市中心建了一座新公園。',
					options: [
						"Un nouveau parc a été créé en centre-ville l'an dernier.",
						"Un nouveau parc est été créé en centre-ville l'an dernier.",
						"Un nouveau parc a créé en centre-ville l'an dernier.",
						"Un nouveau parc sera créé en centre-ville l'an dernier."
					],
					answer: "Un nouveau parc a été créé en centre-ville l'an dernier.",
					tip: '複合過去式的被動結構是「a été + 過去分詞」（不是 *est été）！'
				},
				{
					type: 'listen',
					prompt: '聽這則法語車站廣播公告，發生了什麼事？',
					fr: "Votre attention s'il vous plaît : le train à destination de Lyon est retardé de vingt minutes.",
					zh: '請各位旅客注意：開往里昂的列車誤點二十分鐘。',
					options: ['開往里昂的火車誤點 20 分鐘', '開往里昂的火車已取消', '列車改至 20 號月台', '火車提早 20 分鐘發車'],
					answer: '開往里昂的火車誤點 20 分鐘',
					tip: 'être retardé de = 誤點…；à destination de = 開往…（法國車站天天聽得到！）。'
				},
				{
					type: 'order',
					prompt: '重組法文：「這些決定已被全體市民採納。」',
					fr: "Ces décisions ont été adoptées par les citoyens.",
					zh: '這些決定已由市民採納。',
					words: ['Ces', 'décisions', 'ont', 'été', 'adoptées', 'par', 'les', 'citoyens.'],
					answer: "Ces décisions ont été adoptées par les citoyens.",
					tip: 'décisions 是陰性複數 → adoptées。'
				},
				{
					type: 'dictation',
					prompt: '聽寫公告：「博物館週二休館。」',
					fr: "Le musée est fermé le mardi.",
					zh: '博物館每週二休館。',
					answer: "Le musée est fermé le mardi.",
					tip: 'le mardi（加定冠詞）= 每週二。'
				}
			]
		},

		// ==================== UNIT 18 ====================
		{
			id: 'u18', phase: 3, num: 18, level: 'B1',
			title: '協商、提議與禮貌拒絕（口說必殺技）',
			frTitle: 'Négocier, proposer et refuser poliment',
			goal: '從容應對 DELF B1 口說第二關「角色扮演互動」（說服考官、找折衷方案）',
			lesson: {
				grammar: 'DELF B1 口說第二關（Exercice en interaction）考官會故意刁難或拒絕你，測驗你能不能「禮貌反駁並提出折衷方案」！背熟這四招穩拿高分：\n• 同理開場：Je comprends votre point de vue, mais...（我理解您的觀點，不過…）\n• 溫和提議：Et si on + Imparfait ?（如果我們…怎麼樣？）/ On pourrait...（我們可以…）\n• 禮貌拒絕：C\'est gentil, mais malheureusement je ne peux pas...（謝謝，但遺憾我無法…）\n• 達成折衷：On peut trouver un compromis !（我們可以找個折衷方案！）',
				examples: [
					{ fr: "Je comprends ton hésitation, mais cette activité ne coûte presque rien.", zh: '我理解你的猶豫，但這活動幾乎不花錢。' },
					{ fr: "Et si on essayait d'abord pendant une semaine ?", zh: '那我們先試試看一週怎麼樣？' },
					{ fr: "On pourrait partager les frais pour que ce soit plus équitable.", zh: '我們可以平分費用，這樣會更公平。' }
				],
				dialogue: [
					{ sp: 'Examinateur', fr: "Non, je suis trop fatigué pour sortir ce week-end.", zh: '不要，我這週末太累了不想出門。' },
					{ sp: 'Lin', fr: "Je te comprends ! Et si on faisait simplement une petite balade calme dimanche après-midi ?", zh: '我懂你！那我們週日下午就輕鬆散步一下怎麼樣？' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '口說互動中，你想提出一個輕鬆的點子：「那我們這週六一起去野餐怎麼樣？」',
					fr: "Et si on faisait un pique-nique ensemble samedi ?",
					zh: '那我們週六一起去野餐怎麼樣？',
					options: [
						"Et si on faisait un pique-nique ensemble samedi ?",
						"Et si on fera un pique-nique ensemble samedi ?",
						"Et si on ferait un pique-nique ensemble samedi ?",
						"Et que on fait un pique-nique ensemble samedi ?"
					],
					answer: "Et si on faisait un pique-nique ensemble samedi ?",
					tip: '「Et si on + Imparfait ?」是法國人提議時最自然道地的萬用句！'
				},
				{
					type: 'choice',
					prompt: '考官拒絕你的提案時，哪一句最能展現 B1 的協商力？',
					fr: "Je comprends vos contraintes, mais on pourrait peut-être trouver un compromis.",
					zh: '我理解您的限制，但我們或許能找到折衷方案。',
					options: [
						"Je comprends vos contraintes, mais on pourrait peut-être trouver un compromis.",
						"Non, vous avez tort, faites comme je dis.",
						"D'accord, alors on ne fait rien, au revoir.",
						"Je ne sais pas, c'est trop difficile."
					],
					answer: "Je comprends vos contraintes, mais on pourrait peut-être trouver un compromis.",
					tip: '口說互動最忌諱一被拒絕就放棄！一定要「同理 + 提出替代方案（compromis）」。'
				},
				{
					type: 'listen',
					prompt: '聽這段協商對話，說話者提出了什麼折衷方案？',
					fr: "Si le budget est trop serré, je propose qu'on loue une salle plus petite mais bien située.",
					zh: '如果預算太緊，我提議租一間小一點但交通方便的場地。',
					options: ['租較小但地點好的場地', '直接取消整場活動', '向每個人多收一倍費用', '把活動延到明年夏天'],
					answer: '租較小但地點好的場地',
					tip: 'serré = 吃緊的（budget serré = 預算吃緊）；proposer que + 虛擬式。'
				},
				{
					type: 'order',
					prompt: '重組法文：「我理解你的觀點，但我有個提議。」',
					fr: "Je comprends ton point de vue, mais j'ai une proposition.",
					zh: '我理解你的觀點，但我有個提議。',
					words: ['Je', 'comprends', 'ton', 'point', 'de', 'vue,', 'mais', "j'ai", 'une', 'proposition.'],
					answer: "Je comprends ton point de vue, mais j'ai une proposition.",
					tip: 'ton point de vue = 你的觀點（正式場合換成 votre point de vue）。'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「我們可以找到一個折衷方案。」',
					fr: "On peut trouver un compromis.",
					zh: '我們可以找到一個折衷方案。',
					answer: "On peut trouver un compromis.",
					tip: 'compromis（折衷方案）字尾 s 不發音！'
				}
			]
		},

		// ==================== UNIT 19 ====================
		{
			id: 'u19', phase: 4, num: 19, level: 'B1',
			title: 'B1 真題主題①：職場與遠距工作',
			frTitle: 'Le monde du travail et le télétravail',
			goal: '掌握法國職場核心詞彙，能討論遠距工作的優缺點（DELF B1 第一高頻考題！）',
			lesson: {
				grammar: '「遠距工作（le télétravail）」幾乎年年出現在 DELF B1 寫作、閱讀或口說！必備雙面論點詞彙：\n• 優點：gagner du temps de trajet（省通勤時間）、concilier vie professionnelle et vie personnelle（兼顧工作與生活）、être plus autonome（更自主）\n• 缺點：le manque de lien social（缺乏社交互動）、l\'isolement（孤立感）、avoir du mal à déconnecter（很難真正下班斷網）\n• 折衷方案：le travail hybride（混合辦公，每週進辦公室兩三天）。',
				examples: [
					{ fr: "Le télétravail permet de mieux concilier vie privée et vie professionnelle.", zh: '遠距工作能讓人更兼顧私人生活與職場。' },
					{ fr: "Cependant, travailler seul à la maison peut créer un sentiment d'isolement.", zh: '然而，獨自在家工作可能會產生孤立感。' },
					{ fr: "À mon avis, le travail hybride représente le meilleur équilibre.", zh: '依我之見，混合辦公代表了最佳平衡。' }
				],
				dialogue: [
					{ sp: 'Marc', fr: "Tu préfères travailler au bureau ou en télétravail ?", zh: '你比較喜歡在辦公室還是遠距工作？' },
					{ sp: 'Lin', fr: "Deux jours de télétravail par semaine, c'est idéal : on reste proche de l'équipe tout en évitant les embouteillages.", zh: '每週兩天遠距最理想：既能跟團隊保持緊密，又能避開塞車。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「遠距工作有助於兼顧工作與家庭生活。」哪個動詞最道地？',
					fr: "Le télétravail aide à concilier vie professionnelle et vie familiale.",
					zh: '遠距工作有助於兼顧工作與家庭生活。',
					options: [
						"Le télétravail aide à concilier vie professionnelle et vie familiale.",
						"Le télétravail aide à annuler vie professionnelle et vie familiale.",
						"Le télétravail aide à emprunter vie professionnelle et vie familiale.",
						"Le télétravail aide à fermer vie professionnelle et vie familiale."
					],
					answer: "Le télétravail aide à concilier vie professionnelle et vie familiale.",
					tip: 'concilier A et B = 兼顧／協調 A 與 B，是 DELF B1 滿分級動詞！'
				},
				{
					type: 'listen',
					prompt: '聽這段職場訪談，受訪者覺得遠距工作最大的缺點是？',
					fr: "J'apprécie de ne plus prendre le métro bondé, mais j'ai parfois du mal à déconnecter le soir.",
					zh: '我很喜歡不用再擠爆滿的地鐵，但晚上有時很難真正切斷工作狀態。',
					options: ['晚上很難真正下班放鬆', '家裡網路一直斷線', '同事不回覆訊息', '主管不准他遠距工作'],
					answer: '晚上很難真正下班放鬆',
					tip: 'avoir du mal à + V = 做…有困難；déconnecter = 斷網／切斷工作狀態；bondé = 擠滿人的。'
				},
				{
					type: 'choice',
					prompt: '在求職信中表達「我有三年相關經驗」：',
					fr: "Je dispose de trois ans d'expérience dans ce domaine.",
					zh: '我在這個領域擁有三年經驗。',
					options: [
						"Je dispose de trois ans d'expérience dans ce domaine.",
						"Je fais trois ans d'expérience dans ce domaine.",
						"Je suis trois ans d'expérience dans ce domaine.",
						"J'habite trois ans d'expérience dans ce domaine."
					],
					answer: "Je dispose de trois ans d'expérience dans ce domaine.",
					tip: 'disposer de = 擁有（比 avoir 更正式，非常適合求職信與面試）。'
				},
				{
					type: 'order',
					prompt: '重組法文：「混合辦公提供了很好的平衡。」',
					fr: "Le travail hybride offre un bon équilibre.",
					zh: '混合辦公提供了很好的平衡。',
					words: ['Le', 'travail', 'hybride', 'offre', 'un', 'bon', 'équilibre.'],
					answer: "Le travail hybride offre un bon équilibre.",
					tip: 'offrir un équilibre = 提供平衡。'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「我透過遠距省下很多通勤時間。」',
					fr: "Je gagne beaucoup de temps de trajet.",
					zh: '我省下很多通勤時間。',
					answer: "Je gagne beaucoup de temps de trajet.",
					tip: 'gagner du temps = 省時間；le trajet = 路程／通勤。'
				}
			]
		},

		// ==================== UNIT 20 ====================
		{
			id: 'u20', phase: 4, num: 20, level: 'B1',
			title: 'B1 真題主題②：環保與永續生活',
			frTitle: 'L\'écologie et les gestes du quotidien',
			goal: '流利談論垃圾分類、減塑、大眾運輸與氣候變遷（法國社會最關注議題！）',
			lesson: {
				grammar: '環保（l\'environnement / l\'écologie）是 DELF B1 幾乎必考的常客！掌握這組核心表達：\n• 行動動詞：trier ses déchets（垃圾分類）、réduire le gaspillage alimentaire（減少食物浪費）、privilégier les transports en commun（優先選大眾運輸）、consommer local et de saison（消費在地當季食材）\n• 觀點句：Chacun peut agir à son échelle（每個人都能從自身做起）。',
				examples: [
					{ fr: "Pour protéger la planète, chacun peut faire des gestes simples au quotidien.", zh: '為了保護地球，每個人每天都能做簡單的小舉動。' },
					{ fr: "Il est urgent de réduire notre utilisation du plastique à usage unique.", zh: '減少使用一次性塑膠刻不容緩。' },
					{ fr: "Je préfère acheter des produits locaux plutôt que des produits importés.", zh: '我寧願買在地產品而不是進口貨。' }
				],
				dialogue: [
					{ sp: 'Paul', fr: "Tu fais quoi pour l'environnement chez toi ?", zh: '你在家會做哪些環保行動？' },
					{ sp: 'Lin', fr: "Je trie mes déchets, j'achète de seconde main et j'évite de gaspiller la nourriture.", zh: '我做垃圾分類、買二手物，也避免浪費食物。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「我們必須減少食物浪費。」哪個名詞正確？',
					fr: "Nous devons lutter contre le gaspillage alimentaire.",
					zh: '我們必須對抗食物浪費。',
					options: [
						"Nous devons lutter contre le gaspillage alimentaire.",
						"Nous devons lutter contre le bénéfice alimentaire.",
						"Nous devons lutter contre le paysage alimentaire.",
						"Nous devons lutter contre le voyage alimentaire."
					],
					answer: "Nous devons lutter contre le gaspillage alimentaire.",
					tip: 'le gaspillage alimentaire = 食物浪費；lutter contre = 對抗…（B1 寫作超好用！）。'
				},
				{
					type: 'listen',
					prompt: '聽這則法國超市推廣，他們鼓勵顧客怎麼做？',
					fr: "Pour limiter les déchets, pensez à apporter vos propres sacs réutilisables lorsque vous faites vos courses.",
					zh: '為了減少垃圾，購物時請記得自備環保袋。',
					options: ['購物時自備可重複使用的袋子', '改用網路外送服務', '只購買塑膠包裝商品', '把空瓶子直接丟一般垃圾'],
					answer: '購物時自備可重複使用的袋子',
					tip: 'les déchets = 垃圾；réutilisable = 可重複使用的；faire ses courses = 採買日常用品。'
				},
				{
					type: 'choice',
					prompt: '「越來越多的法國人選擇買二手衣物。」',
					fr: "De plus en plus de Français achètent des vêtements de seconde main.",
					zh: '越來越多法國人購買二手衣物。',
					options: [
						"De plus en plus de Français achètent des vêtements de seconde main.",
						"De plus à plus de Français achètent des vêtements de seconde main.",
						"Plus et plus de Français achètent des vêtements de seconde main.",
						"Beaucoup plus de Français achètent des vêtements de deuxième pied."
					],
					answer: "De plus en plus de Français achètent des vêtements de seconde main.",
					tip: 'de plus en plus de = 越來越多的…；de seconde main = 二手的（法國 Vinted 文化必學！）。'
				},
				{
					type: 'order',
					prompt: '重組法文：「每個人都能從自身做起保護地球。」',
					fr: "Chacun peut agir pour protéger la planète.",
					zh: '每個人都能行動保護地球。',
					words: ['Chacun', 'peut', 'agir', 'pour', 'protéger', 'la', 'planète.'],
					answer: "Chacun peut agir pour protéger la planète.",
					tip: 'agir = 採取行動（短小精悍的 B1 高頻動詞）。'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「我每天都會做垃圾分類。」',
					fr: "Je trie mes déchets tous les jours.",
					zh: '我每天都做垃圾分類。',
					answer: "Je trie mes déchets tous les jours.",
					tip: 'trier（分類）→ je trie；déchets 的 é 記得加閉音符。'
				}
			]
		},

		// ==================== UNIT 21 ====================
		{
			id: 'u21', phase: 4, num: 21, level: 'B1',
			title: 'B1 真題主題③：科技、手機與社群媒體',
			frTitle: 'Les écrans et les réseaux sociaux',
			goal: '客觀分析智慧型手機、社群媒體與 AI 的利弊，學會「既不盲捧也不一味反對」的 B1 辯證法',
			lesson: {
				grammar: '科技與螢幕時間（les écrans）常以「學校禁手機」或「社群媒體對青少年的影響」出題！\n• 優點：rester en contact avec ses proches（與親友保持聯繫）、accéder facilement à l\'information（輕鬆獲取資訊）\n• 風險：la dépendance aux écrans（螢幕成癮）、les fausses informations（假新聞）、perdre la notion du temps（忘記時間）\n• 必用雙面句型：D\'un côté..., d\'un autre côté...（一方面…，另一方面…）。',
				examples: [
					{ fr: "D'un côté, les réseaux sociaux facilitent la communication ; d'un autre côté, ils peuvent créer une dépendance.", zh: '一方面社群媒體促進溝通；另一方面它們可能造成成癮。' },
					{ fr: "Il faut apprendre aux jeunes à vérifier les sources d'information.", zh: '必須教導年輕人查證資訊來源。' },
					{ fr: "Personnellement, j'essaie de poser mon téléphone une heure avant de dormir.", zh: '就我個人而言，我試著睡前一小時放下手機。' }
				],
				dialogue: [
					{ sp: 'Claire', fr: "Tu passes combien de temps sur ton téléphone par jour ?", zh: '你每天花多少時間滑手機？' },
					{ sp: 'Lin', fr: "Trop ! Mais depuis peu, j'ai désactivé les notifications pour mieux me concentrer.", zh: '太多了！不過最近我關掉了通知以便更專心。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「一方面手機很實用，另一方面我們容易分心。」選出正確配對：',
					fr: "D'un côté le smartphone est très utile, d'un autre côté il nous distrait facilement.",
					zh: '一方面手機很實用，另一方面它容易讓我們分心。',
					options: [
						"D'un côté le smartphone est très utile, d'un autre côté il nous distrait facilement.",
						"À un côté le smartphone est très utile, à autre côté il nous distrait facilement.",
						"Dans un côté le smartphone est très utile, dans un autre côté il nous distrait facilement.",
						"Par un côté le smartphone est très utile, par un autre côté il nous distrait facilement."
					],
					answer: "D'un côté le smartphone est très utile, d'un autre côté il nous distrait facilement.",
					tip: 'D\'un côté..., d\'un autre côté...（一方面…另一方面…）是 B1 議論文的黃金骨架！'
				},
				{
					type: 'listen',
					prompt: '聽這段新聞摘錄，專家建議家長怎麼處理孩子的螢幕時間？',
					fr: "Les spécialistes recommandent de fixer des règles claires plutôt que d'interdire totalement les écrans.",
					zh: '專家建議訂立清楚的規則，而不是完全禁止螢幕。',
					options: ['訂立清楚規則而非全面禁止', '完全沒收所有電子產品', '讓孩子每天自由使用五小時', '只允許在睡前滑手機'],
					answer: '訂立清楚規則而非全面禁止',
					tip: 'plutôt que de + V = 與其…不如…（超級實用的 B1 比較表達！）。'
				},
				{
					type: 'choice',
					prompt: '「在網路上分享文章前，最好先查證消息來源。」',
					fr: "Avant de partager un article en ligne, il vaut mieux vérifier la source.",
					zh: '在網路分享文章前，最好先查證來源。',
					options: [
						"Avant de partager un article en ligne, il vaut mieux vérifier la source.",
						"Avant que partager un article en ligne, il vaut mieux vérifier la source.",
						"Avant de partager un article en ligne, il faut mieux vérifier la source.",
						"Après de partager un article en ligne, il vaut mieux vérifier la source."
					],
					answer: "Avant de partager un article en ligne, il vaut mieux vérifier la source.",
					tip: 'avant de + 原形動詞；il vaut mieux + 原形動詞 = 最好還是…（不是 *il faut mieux）。'
				},
				{
					type: 'order',
					prompt: '重組法文：「我關掉了通知以便更專心。」',
					fr: "J'ai désactivé les notifications pour mieux me concentrer.",
					zh: '我關掉了通知以便更專心。',
					words: ["J'ai", 'désactivé', 'les', 'notifications', 'pour', 'mieux', 'me', 'concentrer.'],
					answer: "J'ai désactivé les notifications pour mieux me concentrer.",
					tip: 'se concentrer = 專心；désactiver = 關閉／停用。'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「這讓我能與遠方的家人保持聯繫。」',
					fr: "Cela me permet de rester en contact avec ma famille.",
					zh: '這讓我能與家人保持聯繫。',
					answer: "Cela me permet de rester en contact avec ma famille.",
					tip: 'Cela me permet de...（這讓我能夠…）在作文跟口說裡萬用百搭！'
				}
			]
		},

		// ==================== UNIT 22 ====================
		{
			id: 'u22', phase: 4, num: 22, level: 'B1',
			title: 'B1 真題主題④：健康、飲食與生活平衡',
			frTitle: 'La santé, l\'alimentation et le bien-être',
			goal: '流利討論飲食習慣、運動、壓力管理與法國醫療生活',
			lesson: {
				grammar: '健康與身心平衡（le bien-être）是法國人超愛聊、DELF B1 也常出的主題：\n• 必備表達：manger équilibré（均衡飲食）、pratiquer une activité physique régulière（規律運動）、gérer son stress（管理壓力）、prendre soin de sa santé（照顧健康）\n• 副動詞（Gérondif：en + 現在分詞）表「同時」或「方式」：En marchant trente minutes par jour, on se sent beaucoup mieux !（透過每天走三十分鐘，人會感覺好很多！）',
				examples: [
					{ fr: "En cuisinant soi-même, on évite les plats trop sucrés ou trop salés.", zh: '透過自己下廚，就能避開太甜或太鹹的餐點。' },
					{ fr: "Le manque de sommeil a un impact direct sur notre humeur.", zh: '睡眠不足會直接影響我們的心情。' },
					{ fr: "Faire du sport m'aide énormément à évacuer le stress.", zh: '運動大大幫助我釋放壓力。' }
				],
				dialogue: [
					{ sp: 'Marc', fr: "Comment tu fais pour rester en forme en hiver ?", zh: '你冬天怎麼保持好狀態？' },
					{ sp: 'Lin', fr: "Je dors suffisamment et je vais à la piscine deux fois par semaine en sortant du travail.", zh: '我睡夠，而且每週兩次下班順路去游泳池。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '用副動詞（Gérondif）表達方式：「透過每天走路，你可以改善健康。」',
					fr: "En marchant chaque jour, on améliore sa santé.",
					zh: '透過每天走路，人能改善健康。',
					options: [
						"En marchant chaque jour, on améliore sa santé.",
						"En marcher chaque jour, on améliore sa santé.",
						"Dans marchant chaque jour, on améliore sa santé.",
						"Pour marchant chaque jour, on améliore sa santé."
					],
					answer: "En marchant chaque jour, on améliore sa santé.",
					tip: 'Gérondif 結構固定為「en + 動詞詞幹 + -ant」（marchons → en marchant），寫進 B1 作文非常加分！'
				},
				{
					type: 'listen',
					prompt: '聽這段健康專欄建議，營養師最強調什麼？',
					fr: "Il ne s'agit pas de suivre un régime strict, mais plutôt d'adopter une alimentation variée et équilibrée.",
					zh: '重點不在於嚴格節食，而是採取多樣且均衡的飲食。',
					options: ['採取多樣且均衡的飲食，不必極端節食', '每天只能吃生菜沙拉', '完全戒掉所有碳水化合物', '一天只吃一餐最健康'],
					answer: '採取多樣且均衡的飲食，不必極端節食',
					tip: 'il ne s\'agit pas de..., mais de... = 重點不在於…而在於…（超漂亮的 B1 論述句！）。'
				},
				{
					type: 'choice',
					prompt: '「長期壓力對睡眠品質有負面影響。」',
					fr: "Le stress chronique a un impact négatif sur la qualité du sommeil.",
					zh: '長期壓力對睡眠品質有負面影響。',
					options: [
						"Le stress chronique a un impact négatif sur la qualité du sommeil.",
						"Le stress chronique fait un impact négatif dans la qualité du sommeil.",
						"Le stress chronique est un impact négatif pour la qualité du sommeil.",
						"Le stress chronique a un impact négatif à la qualité du sommeil."
					],
					answer: "Le stress chronique a un impact négatif sur la qualité du sommeil.",
					tip: '固定搭配：avoir un impact sur...（對…產生影響）。'
				},
				{
					type: 'order',
					prompt: '重組法文：「運動幫助我釋放壓力。」',
					fr: "Le sport m'aide à évacuer le stress.",
					zh: '運動幫助我釋放壓力。',
					words: ['Le', 'sport', "m'aide", 'à', 'évacuer', 'le', 'stress.'],
					answer: "Le sport m'aide à évacuer le stress.",
					tip: 'aider quelqu\'un à + V；évacuer le stress = 排解壓力。'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「好好照顧自己的健康很重要。」',
					fr: "Il est important de prendre soin de sa santé.",
					zh: '照顧自己的健康很重要。',
					answer: "Il est important de prendre soin de sa santé.",
					tip: 'prendre soin de = 照顧…；la santé = 健康。'
				}
			]
		},

		// ==================== UNIT 23 ====================
		{
			id: 'u23', phase: 4, num: 23, level: 'B1',
			title: 'B1 真題主題⑤：在法國生活、旅遊與文化差異',
			frTitle: 'Vivre en France, voyages et culture',
			goal: '流利分享跨文化適應經驗、旅遊方式（慢遊／生態旅遊）與融入法國社會的心得',
			lesson: {
				grammar: '這是對居住在法國的考生最友善的主題！DELF B1 口說第一關跟第三關常問「融入法國生活的收穫／困難」或「旅遊方式改變」：\n• 跨文化詞彙：s\'adapter à une nouvelle culture（適應新文化）、le choc culturel（文化衝擊）、s\'intégrer（融入）、élargir ses horizons（開拓眼界）\n• 旅遊詞彙：le tourisme durable（永續旅遊）、découvrir le patrimoine（探索文化遺產）、sortir des sentiers battus（走非觀光客路線）。',
				examples: [
					{ fr: "Au début, j'ai vécu un petit choc culturel, mais je m'y suis vite habituée.", zh: '一開始我經歷了點文化衝擊，但我很快就習慣了。' },
					{ fr: "Vivre à l'étranger m'a permis d'élargir mes horizons et de gagner en autonomie.", zh: '在國外生活讓我開拓了眼界並變得更獨立。' },
					{ fr: "De plus en plus de voyageurs privilégient le tourisme lent et respectueux de la nature.", zh: '越來越多旅人偏好慢遊且尊重自然的旅遊方式。' }
				],
				dialogue: [
					{ sp: 'Examinateur', fr: "Qu'est-ce qui vous a le plus surprise en arrivant en France ?", zh: '您剛來法國時最驚訝的是什麼？' },
					{ sp: 'Lin', fr: "J'ai été surprise par l'importance des repas en famille et des débats entre amis !", zh: '我很驚訝法國人這麼重視家庭聚餐和朋友間的思辨討論！' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「花了一點時間我才習慣這裡的步調。」（注意反身動詞 s\'habituer à！）',
					fr: "Il m'a fallu un peu de temps pour m'habituer au rythme de vie ici.",
					zh: '我花了一點時間才習慣這裡的生活步調。',
					options: [
						"Il m'a fallu un peu de temps pour m'habituer au rythme de vie ici.",
						"Il m'a fallu un peu de temps pour habituer le rythme de vie ici.",
						"J'ai fallu un peu de temps pour m'habituer du rythme de vie ici.",
						"Il m'a fallu un peu de temps pour me habituer dans le rythme de vie ici."
					],
					answer: "Il m'a fallu un peu de temps pour m'habituer au rythme de vie ici.",
					tip: 'Il m\'a fallu + 時間 + pour + V（我花了多少時間才…）；s\'habituer À = 習慣於…。'
				},
				{
					type: 'listen',
					prompt: '聽這段口說分享，說話者喜歡哪一種旅遊方式？',
					fr: "Quand je voyage, j'essaie de sortir des sentiers battus et de rencontrer des habitants locaux.",
					zh: '我去旅行時，喜歡避開大眾觀光路線並認識當地居民。',
					options: ['走冷門路線、與當地人交流', '參加緊湊的大型購物團', '只待在高級飯店裡休息', '一天內趕完十個熱門景點'],
					answer: '走冷門路線、與當地人交流',
					tip: 'sortir des sentiers battus（字面：走出踏平的小徑）= 不走尋常觀光路線！超加分慣用語！'
				},
				{
					type: 'choice',
					prompt: '「學習當地語言是融入法國社會的關鍵。」',
					fr: "Maîtriser la langue est essentiel pour bien s'intégrer dans la société française.",
					zh: '掌握語言對於好好融入法國社會至關重要。',
					options: [
						"Maîtriser la langue est essentiel pour bien s'intégrer dans la société française.",
						"Maîtriser la langue est essentiel pour bien s'ennuyer dans la société française.",
						"Maîtriser la langue est essentiel pour bien se tromper dans la société française.",
						"Maîtriser la langue est essentiel pour bien s'éloigner dans la société française."
					],
					answer: "Maîtriser la langue est essentiel pour bien s'intégrer dans la société française.",
					tip: 's\'intégrer dans = 融入…；maîtriser une langue = 掌握一門語言。'
				},
				{
					type: 'order',
					prompt: '重組法文：「在國外生活讓我開拓了眼界。」',
					fr: "Vivre à l'étranger m'a permis d'élargir mes horizons.",
					zh: '在國外生活讓我開拓了眼界。',
					words: ['Vivre', 'à', "l'étranger", "m'a", 'permis', "d'élargir", 'mes', 'horizons.'],
					answer: "Vivre à l'étranger m'a permis d'élargir mes horizons.",
					tip: 'permettre à qqn de + V（讓某人能夠…）在口說第一關自我介紹超好用！'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「我很快適應了新生活。」',
					fr: "Je me suis vite adaptée à ma nouvelle vie.",
					zh: '我很快適應了我的新生活。',
					answer: "Je me suis vite adaptée à ma nouvelle vie.",
					accepted: ["Je me suis vite adapté à ma nouvelle vie."],
					tip: 's\'adapter à = 適應…（男女皆可：adapté / adaptée）。'
				}
			]
		},

		// ==================== UNIT 24 ====================
		{
			id: 'u24', phase: 4, num: 24, level: 'B1',
			title: 'DELF B1 綜合模擬衝刺（跨單元總驗收）',
			frTitle: 'Sprint final : prêt(e) pour le DELF B1 !',
			goal: '串聯過去雙時態、代名詞、關係子句、條件式、虛擬式與邏輯連接詞，正式迎戰 B1！',
			lesson: {
				grammar: '恭喜你走到最後一個綜合衝刺單元！考場上拿到 DELF B1 合格（總分 ≥ 50/100，單科 ≥ 5/25）的黃金檢核清單：\n1. 敘事有層次：Passé composé + Imparfait\n2. 句型有連結：qui / que / où / dont + le / lui / y / en\n3. 論證有骨架：Tout d\'abord → En effet → Cependant / Malgré → En conclusion\n4. 亮點有加分：Conditionnel（禮貌／建議）+ Subjonctif（Il faut que / Bien que / Je ne pense pas que）！',
				examples: [
					{ fr: "Bien que cet examen demande de la régularité, je suis prête à relever le défi !", zh: '雖然這場考試需要持之以恆，我已準備好迎接挑戰！' },
					{ fr: "Si j'avais un conseil à donner, ce serait d'écouter un peu de français chaque matin.", zh: '如果要我給一個建議，那就是每天早上聽一點法文。' },
					{ fr: "Grâce aux efforts que j'ai fournis cette année, je me sens beaucoup plus à l'aise à l'oral.", zh: '多虧我今年付出的努力，我開口說法文自在多了。' }
				],
				dialogue: [
					{ sp: 'Examinateur', fr: "Merci beaucoup pour cet échange très intéressant !", zh: '非常感謝這場很精彩的對談！' },
					{ sp: 'Lin', fr: "C'est moi qui vous remercie. Passez une excellente journée !", zh: '是我要謝謝您。祝您有美好的一天！' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '【綜合檢定 1】選出完全正確的 B1 高分複合句（讓步虛擬式 + 結果）：',
					fr: "Bien que le projet soit ambitieux, je suis certaine qu'il réussira.",
					zh: '雖然這計畫很有野心，我確信它會成功。',
					options: [
						"Bien que le projet soit ambitieux, je suis certaine qu'il réussira.",
						"Bien que le projet est ambitieux, je suis certaine qu'il réussira.",
						"Malgré que le projet soit ambitieux, je suis certaine qu'il réussit.",
						"Bien que le projet sera ambitieux, je suis certaine qu'il réussira."
					],
					answer: "Bien que le projet soit ambitieux, je suis certaine qu'il réussira.",
					tip: 'Bien que + 虛擬式 (soit)；肯定句 je suis certaine que + 未來式 (réussira)！'
				},
				{
					type: 'choice',
					prompt: '【綜合檢定 2】結合關係代名詞 dont 與過去式：「這就是我一直夢想的工作。」(rêver de)',
					fr: "C'est exactement le métier dont j'ai toujours rêvé.",
					zh: '這正是我一直夢想的職業。',
					options: [
						"C'est exactement le métier dont j'ai toujours rêvé.",
						"C'est exactement le métier que j'ai toujours rêvé.",
						"C'est exactement le métier où j'ai toujours rêvé.",
						"C'est exactement le métier qui j'ai toujours rêvé."
					],
					answer: "C'est exactement le métier dont j'ai toujours rêvé.",
					tip: 'rêver DE quelque chose → 用 dont 完美串聯！'
				},
				{
					type: 'choice',
					prompt: '【綜合檢定 3】非真實假設句：「如果公共交通免費，更多人會放棄開車。」',
					fr: "Si les transports étaient gratuits, plus de gens laisseraient leur voiture.",
					zh: '如果大眾運輸免費，更多人會放下汽車。',
					options: [
						"Si les transports étaient gratuits, plus de gens laisseraient leur voiture.",
						"Si les transports seraient gratuits, plus de gens laisseraient leur voiture.",
						"Si les transports étaient gratuits, plus de gens laisseront leur voiture.",
						"Si les transports sont gratuits, plus de gens laisseraient leur voiture."
					],
					answer: "Si les transports étaient gratuits, plus de gens laisseraient leur voiture.",
					tip: 'Si + Imparfait (étaient) → Conditionnel présent (laisseraient)！'
				},
				{
					type: 'listen',
					prompt: '【綜合檢定 4】聽這段考場結尾致謝，哪個意思正確？',
					fr: "Grâce à tous les efforts que j'ai fournis, je me sens enfin prête à passer le DELF B1.",
					zh: '多虧我付出的所有努力，我終於覺得準備好去考 DELF B1 了。',
					options: ['多虧努力，終於準備好應考 DELF B1', '覺得自己還沒準備好想延期', '決定改考 DELF A1', '後悔花了太多時間學法文'],
					answer: '多虧努力，終於準備好應考 DELF B1',
					tip: 'fournir des efforts = 付出努力；se sentir prêt(e) à = 覺得自己準備好做…。'
				},
				{
					type: 'order',
					prompt: '【綜合檢定 5】重組這句考場滿分道別語：「是我要謝謝您！」',
					fr: "C'est moi qui vous remercie !",
					zh: '是我要謝謝您！',
					words: ["C'est", 'moi', 'qui', 'vous', 'remercie !'],
					answer: "C'est moi qui vous remercie !",
					tip: '法文道地強調句 C\'est moi qui...（口說結束講這句，考官印象分直接拉滿！）。'
				}
			]
		}
	];
})();
