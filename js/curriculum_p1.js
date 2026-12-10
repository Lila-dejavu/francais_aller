// ===== Cap DELF B1 Curriculum — Part 1: Phase 1 (A1->A2) & Phase 2 (A2+->B1) =====
// Units 1 to 12: Spiral progression from OFII A1 into solid A2+ / B1 bridge
(function () {
	'use strict';

	window.CURRICULUM_PHASES = [
		{ id: 1, badge: '階段 1｜A1 → A2', title: '生活敘事與核心時態', desc: '從 OFII A1 出發，穩固過去式、未來式與法國日常溝通' },
		{ id: 2, badge: '階段 2｜A2+ → B1', title: '長句串聯與邏輯表達', desc: '學會代名詞、關係子句、因果轉折與假設句，告別碎短句' },
		{ id: 3, badge: '階段 3｜DELF B1 文法', title: '觀點、虛擬式與協商', desc: '掌握 DELF B1 高分必備：表達立場、虛擬式、轉述與禮貌協商' },
		{ id: 4, badge: '階段 4｜DELF B1 主題', title: '六大必考主題總實戰', desc: '職場、環保、科技、健康、法國生活與綜合實戰衝刺' }
	];

	window.CURRICULUM_PART1 = [
		// ==================== UNIT 1 ====================
		{
			id: 'u01', phase: 1, num: 1, level: 'A1+',
			title: '法國日常與頻率表達',
			frTitle: 'Mon quotidien en France',
			goal: '流暢描述自己在法國的日常作息、習慣與頻率（銜接 OFII A1）',
			lesson: {
				grammar: 'A1 邁向 A2 的第一步，是讓現在式句子更自然：搭配反身動詞（se lever, se promener）與頻率副詞。特別注意副詞位置要分開記：\n① 短頻率副詞（souvent 常常、parfois 有時、rarement 很少、toujours 總是、jamais 從不）放在現在式動詞「後面」（例：Je prends souvent le métro.）。\n② d\'habitude（通常）是時間片語，通常放在「句首」加逗號（例：D\'habitude, je me lève à 7h30.），也可以放句尾。',
				examples: [
					{ fr: "D'habitude, je me lève à sept heures et demie.", zh: '通常我七點半起床。' },
					{ fr: "Je prends souvent le métro pour aller en cours.", zh: '我常搭地鐵去上課。' },
					{ fr: "Le week-end, je ne travaille jamais, je me repose.", zh: '週末我從不工作，我會休息。' }
				],
				dialogue: [
					{ sp: 'Claire', fr: "Tu fais quoi d'habitude le matin ?", zh: '你早上通常做什麼？' },
					{ sp: 'Lin', fr: "Je prends un café, puis je révise mon français pendant trente minutes.", zh: '我喝杯咖啡，然後複習三十分鐘法文。' },
					{ sp: 'Claire', fr: "C'est une très bonne habitude !", zh: '這真是個很棒的習慣！' }
				]
			},
			exercises: [
				{
					type: 'listen',
					prompt: '聽這句法文，選出最正確的中文意思：',
					fr: "D'habitude, je me lève à sept heures et demie.",
					zh: '通常我七點半起床。',
					options: ['通常我七點半起床。', '我偶爾七點半出門。', '我昨天七點半才睡覺。', '我每天八點半起床。'],
					answer: '通常我七點半起床。',
					tip: "d'habitude = 通常；se lever = 起床；sept heures et demie = 七點半。"
				},
				{
					type: 'choice',
					prompt: '選出正確的動詞與副詞位置：「我常在超市買水果。」',
					fr: "J'achète souvent des fruits au supermarché.",
					zh: '我常在超市買水果。',
					options: [
						"J'achète souvent des fruits au supermarché.",
						"Je souvent achète des fruits au supermarché.",
						"J'acheté souvent des fruits au supermarché.",
						"Je m'achète souvent de fruits au supermarché."
					],
					answer: "J'achète souvent des fruits au supermarché.",
					tip: '短的頻率副詞（souvent, toujours, jamais）在現在式中放在動詞「後面」。'
				},
				{
					type: 'choice',
					prompt: '「週末我從不早起。」哪個否定句寫法正確？',
					fr: "Le week-end, je ne me lève jamais tôt.",
					zh: '週末我從不早起。',
					options: [
						"Le week-end, je ne me lève jamais tôt.",
						"Le week-end, je me ne lève pas jamais tôt.",
						"Le week-end, je ne lève me jamais tôt.",
						"Le week-end, ne je me lève jamais tôt."
					],
					answer: "Le week-end, je ne me lève jamais tôt.",
					tip: '反身動詞否定結構：ne + 反身代詞 (me) + 動詞 (lève) + jamais（不需再加 pas）。'
				},
				{
					type: 'order',
					prompt: '將單字排成正確法文：「我每天複習二十分鐘法文。」',
					fr: "Je révise mon français vingt minutes par jour.",
					zh: '我每天複習二十分鐘法文。',
					words: ['Je', 'révise', 'mon', 'français', 'vingt', 'minutes', 'par', 'jour.'],
					answer: "Je révise mon français vingt minutes par jour.",
					tip: 'par jour = 每天；réviser = 複習。'
				},
				{
					type: 'dictation',
					prompt: '聽寫句子（注意重音符號）：「我常常搭地鐵。」',
					fr: "Je prends souvent le métro.",
					zh: '我常常搭地鐵。',
					answer: "Je prends souvent le métro.",
					tip: 'prendre 在 je 時變化為 prends，métro 的 é 記得加閉音符！'
				}
			]
		},

		// ==================== UNIT 2 ====================
		{
			id: 'u02', phase: 1, num: 2, level: 'A2',
			title: '昨天發生了什麼？（複合過去式）',
			frTitle: 'Raconter un événement au passé composé',
			goal: '正確區分 avoir 與 être 助動詞，清楚交代過去完成的單一事件',
			lesson: {
				grammar: 'DELF A2/B1 必考基礎！複合過去式（Passé composé）用來講「已完成的一次性動作」。大多數動詞用 avoir（j\'ai mangé, j\'ai fini, j\'ai pris）；14 個位移／狀態變化動詞（aller, venir, arriver, partir, rester, tomber...）與所有反身動詞用 être，且過去分詞要隨主詞性數變化！',
				examples: [
					{ fr: "Hier, j'ai pris rendez-vous chez le médecin.", zh: '昨天我預約了看醫生。' },
					{ fr: "Elle est allée à la préfecture ce matin.", zh: '她今天早上去了警察局（省政府）。' },
					{ fr: "Nous nous sommes promenés au parc.", zh: '我們在公園散了步。' }
				],
				dialogue: [
					{ sp: 'Marc', fr: "Tu as fait quoi hier soir ?", zh: '你昨晚做了什麼？' },
					{ sp: 'Lin', fr: "Je suis allée au cinéma avec une amie, puis nous avons dîné ensemble.", zh: '我跟朋友去看電影，然後我們一起吃晚餐。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「我昨天去郵局了。」（主詞為女性）哪一句正確？',
					fr: "Hier, je suis allée à la poste.",
					zh: '昨天我去了郵局。',
					options: [
						"Hier, je suis allée à la poste.",
						"Hier, j'ai allé à la poste.",
						"Hier, je suis allé à la poste.",
						"Hier, j'ai allée à la poste."
					],
					answer: "Hier, je suis allée à la poste.",
					tip: 'aller 是位移動詞，助動詞必須用 être；女性主詞過去分詞加 -e → allée。'
				},
				{
					type: 'listen',
					prompt: '聽音檔，選出這個人今天早上完成了什麼事：',
					fr: "Ce matin, j'ai envoyé mon dossier par la poste.",
					zh: '今天早上我用郵局寄出了我的申請資料。',
					options: ['寄出了申請資料', '弄丟了居留證資料', '去銀行開了戶頭', '取消了早上的預約'],
					answer: '寄出了申請資料',
					tip: 'envoyer = 寄送；mon dossier = 我的文件/申請資料（法國行政高頻詞！）。'
				},
				{
					type: 'choice',
					prompt: '「他們昨天沒來參加派對。」正確否定句是？',
					fr: "Ils ne sont pas venus à la fête hier.",
					zh: '他們昨天沒來參加派對。',
					options: [
						"Ils ne sont pas venus à la fête hier.",
						"Ils ne venus pas sont à la fête hier.",
						"Ils n'ont pas venu à la fête hier.",
						"Ils sont ne pas venus à la fête hier."
					],
					answer: "Ils ne sont pas venus à la fête hier.",
					tip: '複合過去式的 ne...pas 包住「助動詞」；venir 用 être，複數主詞加 -s → venus。'
				},
				{
					type: 'order',
					prompt: '排出正確法文：「我們昨天在巴黎遇見了保羅。」',
					fr: "Nous avons rencontré Paul à Paris hier.",
					zh: '我們昨天在巴黎遇見了保羅。',
					words: ['Nous', 'avons', 'rencontré', 'Paul', 'à', 'Paris', 'hier.'],
					answer: "Nous avons rencontré Paul à Paris hier.",
					tip: 'rencontrer（遇見）搭配助動詞 avoir。'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「我預約了看醫生。」',
					fr: "J'ai pris rendez-vous chez le médecin.",
					zh: '我預約了看醫生。',
					answer: "J'ai pris rendez-vous chez le médecin.",
					tip: 'prendre 的過去分詞是不規則的 pris；prendre rendez-vous = 預約。'
				}
			]
		},

		// ==================== UNIT 3 ====================
		{
			id: 'u03', phase: 1, num: 3, level: 'A2',
			title: '回憶與過去背景（未完成過去式）',
			frTitle: 'Décrire le passé à l\'imparfait',
			goal: '用未完成過去式描述以前的習慣、天氣、心情與故事背景',
			lesson: {
				grammar: '未完成過去式（Imparfait）用來描繪「過去的習慣、持續狀態、天氣與環境」。變化超規律：取現在式 nous 的詞幹 + -ais, -ais, -ait, -ions, -iez, -aient（唯一例外是 être → ét-：j\'étais）。',
				examples: [
					{ fr: "Avant, j'habitais dans une petite ville à Taïwan.", zh: '以前我住在台灣的一個小城市。' },
					{ fr: "Il faisait très beau et les oiseaux chantaient.", zh: '當時天氣很好，鳥兒在歌唱。' },
					{ fr: "Quand j'étais enfant, je lisais beaucoup de bandes dessinées.", zh: '我小時候看很多漫畫。' }
				],
				dialogue: [
					{ sp: 'Paul', fr: "Tu aimais ton ancien travail ?", zh: '你喜歡以前的工作嗎？' },
					{ sp: 'Lin', fr: "Oui, mes collègues étaient sympas, mais je travaillais trop tard.", zh: '喜歡，我同事人很好，但我以前工作到太晚了。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「以前我住在海邊。」填入正確的 Imparfait：',
					fr: "Avant, j'habitais près de la mer.",
					zh: '以前我住在海邊。',
					options: [
						"Avant, j'habitais près de la mer.",
						"Avant, j'ai habité près de la mer.",
						"Avant, j'habite près de la mer.",
						"Avant, j'habiterai près de la mer."
					],
					answer: "Avant, j'habitais près de la mer.",
					tip: '描述「以前持續的居住狀態／習慣」優先使用 Imparfait（habiter → j\'habitais）。'
				},
				{
					type: 'choice',
					prompt: '「我們以前每個星期日都會去看奶奶。」',
					fr: "Nous allions chez ma grand-mère chaque dimanche.",
					zh: '我們以前每個星期日都會去看奶奶。',
					options: [
						"Nous allions chez ma grand-mère chaque dimanche.",
						"Nous sommes allés chez ma grand-mère chaque dimanche.",
						"Nous allons chez ma grand-mère chaque dimanche.",
						"Nous étions aller chez ma grand-mère chaque dimanche."
					],
					answer: "Nous allions chez ma grand-mère chaque dimanche.",
					tip: 'chaque dimanche（每個星期日）是重複習慣標誌 → Imparfait：nous allons → nous allions。'
				},
				{
					type: 'listen',
					prompt: '聽音檔，說話者以前對舊工作有什麼抱怨？',
					fr: "Mes collègues étaient sympas, mais je travaillais souvent le week-end.",
					zh: '我同事很好，但我以前常在週末加班。',
					options: ['常要在週末工作', '薪水太低', '通勤時間太長', '主管很嚴格'],
					answer: '常要在週末工作',
					tip: 'étaient（是）與 travaillais（工作）都是過去背景狀態的 Imparfait。'
				},
				{
					type: 'order',
					prompt: '重組法文：「當時下著雨，而且天氣很冷。」',
					fr: "Il pleuvait et il faisait très froid.",
					zh: '當時下著雨，而且天氣很冷。',
					words: ['Il', 'pleuvait', 'et', 'il', 'faisait', 'très', 'froid.'],
					answer: "Il pleuvait et il faisait très froid.",
					tip: '過去的天氣描述一律用 Imparfait：il pleuvait / il faisait froid。'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「我小時候非常害羞。」',
					fr: "Quand j'étais enfant, j'étais très timide.",
					zh: '我小時候非常害羞。',
					answer: "Quand j'étais enfant, j'étais très timide.",
					tip: 'être 的 Imparfait 詞幹是 ét-：j\'étais。'
				}
			]
		},

		// ==================== UNIT 4 ====================
		{
			id: 'u04', phase: 1, num: 4, level: 'A2',
			title: '過去雙時態對決：講一個完整故事',
			frTitle: 'Passé composé vs Imparfait',
			goal: '像母語者一樣結合背景（Imparfait）與突發事件（Passé composé）',
			lesson: {
				grammar: '這是 DELF B1 寫作與口說最關鍵的分水嶺！想像拍電影：\n• Imparfait = 背景畫面（正在進行的動作、環境、心情）\n• Passé composé = 突然切入的動作（tout à coup 突然、quand 當...時）。',
				examples: [
					{ fr: "Je marchais dans la rue quand j'ai vu mon voisin.", zh: '我正走在街上時，看見了我的鄰居。' },
					{ fr: "Comme il pleuvait, nous avons décidé de rester à la maison.", zh: '因為當時在下雨，我們決定待在家。' },
					{ fr: "Elle dormait profondément quand le téléphone a sonné.", zh: '電話響的時候她正在熟睡。' }
				],
				dialogue: [
					{ sp: 'Claire', fr: "Pourquoi tu es arrivée en retard ?", zh: '你怎麼遲到了？' },
					{ sp: 'Lin', fr: "J'attendais le bus depuis vingt minutes, et tout à coup il est tombé en panne !", zh: '我等公車等了二十分鐘，結果它突然拋錨了！' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「我正要出門時，郵差按了門鈴。」選出正確時態組合：',
					fr: "Je sortais de chez moi quand le facteur a sonné.",
					zh: '我正要出門時，郵差按了門鈴。',
					options: [
						"Je sortais de chez moi quand le facteur a sonné.",
						"Je suis sortie de chez moi quand le facteur sonnait.",
						"Je sortais de chez moi quand le facteur sonnait.",
						"Je sors de chez moi quand le facteur a sonné."
					],
					answer: "Je sortais de chez moi quand le facteur a sonné.",
					tip: '「正要出門」是背景（Imparfait: sortais）；「按門鈴」是突發單一事件（Passé composé: a sonné）。'
				},
				{
					type: 'choice',
					prompt: '「因為我很累，所以我九點就睡了。」',
					fr: "Comme j'étais fatiguée, je me suis couchée à neuf heures.",
					zh: '因為我很累，所以我九點就睡了。',
					options: [
						"Comme j'étais fatiguée, je me suis couchée à neuf heures.",
						"Comme j'ai été fatiguée, je me couchais à neuf heures.",
						"Comme je suis fatiguée, je me suis couchée à neuf heures.",
						"Comme j'étais fatiguée, je me couche à neuf heures."
					],
					answer: "Comme j'étais fatiguée, je me suis couchée à neuf heures.",
					tip: '「覺得累」是當時狀態（étais）；「九點去睡覺」是完成動作（me suis couchée）。'
				},
				{
					type: 'listen',
					prompt: '聽這段法國生活小插曲，發生了什麼突發狀況？',
					fr: "Nous dînions tranquillement au restaurant quand les lumières se sont éteintes.",
					zh: '我們正在餐廳安靜吃晚餐時，燈突然全熄了。',
					options: ['餐廳突然停電熄燈了', '服務生送錯了餐點', '朋友突然打電話取消', '外面突然下起冰雹'],
					answer: '餐廳突然停電熄燈了',
					tip: 'dînions（正在吃，Imparfait）+ se sont éteintes（突然熄滅，Passé composé）。'
				},
				{
					type: 'order',
					prompt: '排成完整故事句：「我正看書時，手機響了。」',
					fr: "Je lisais un livre quand mon téléphone a sonné.",
					zh: '我正看書時，手機響了。',
					words: ['Je', 'lisais', 'un', 'livre', 'quand', 'mon', 'téléphone', 'a', 'sonné.'],
					answer: "Je lisais un livre quand mon téléphone a sonné.",
					tip: 'lisais（背景）+ quand + a sonné（打斷的動作）。'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「因為在下雨，我帶了雨傘。」',
					fr: "Il pleuvait, alors j'ai pris mon parapluie.",
					zh: '當時在下雨，所以我帶了雨傘。',
					answer: "Il pleuvait, alors j'ai pris mon parapluie.",
					tip: 'alors = 所以；parapluie = 雨傘。'
				}
			]
		},

		// ==================== UNIT 5 ====================
		{
			id: 'u05', phase: 1, num: 5, level: 'A2',
			title: '未來計畫與考試目標（未來式）',
			frTitle: 'Parler de ses projets au futur',
			goal: '區分近未來（Futur proche）與簡單未來式（Futur simple），談論人生與考試計畫',
			lesson: {
				grammar: 'DELF B1 口說第一關必問「未來計畫」！\n• Futur proche（aller + 原形動詞）：馬上要發生的確定安排（Ce soir, je vais cuisiner）。\n• Futur simple（原形動詞 + -ai, -as, -a, -ons, -ez, -ont）：中長期計畫、承諾或願景（L\'année prochaine, je passerai le DELF B1）。常見不規則詞幹：être → ser-, avoir → aur-, aller → ir-, faire → fer-, pouvoir → pourr-。',
				examples: [
					{ fr: "Ce week-end, je vais visiter le musée d'Orsay.", zh: '這週末我要去參觀奧賽美術館。' },
					{ fr: "L'année prochaine, je passerai l'examen du DELF B1.", zh: '明年我將參加 DELF B1 考試。' },
					{ fr: "Quand j'aurai mon diplôme, je chercherai un meilleur emploi.", zh: '等我拿到證書後，我會找更好的工作。' }
				],
				dialogue: [
					{ sp: 'Examinateur', fr: "Quels sont vos projets pour l'année prochaine ?", zh: '您明年有什麼計畫？' },
					{ sp: 'Lin', fr: "Je vais suivre des cours intensifs et j'espère que je réussirai le DELF B1.", zh: '我打算上密集班，希望我能考過 DELF B1。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「等我時間比較多時，我會去南法旅行。」（注意 quand 後面兩邊都要未來式！）',
					fr: "Quand j'aurai plus de temps, j'irai dans le sud de la France.",
					zh: '等我時間比較多時，我會去南法旅行。',
					options: [
						"Quand j'aurai plus de temps, j'irai dans le sud de la France.",
						"Quand j'ai plus de temps, j'irai dans le sud de la France.",
						"Quand j'avais plus de temps, j'allerai dans le sud de la France.",
						"Quand j'aurai plus de temps, j'allerai dans le sud de la France."
					],
					answer: "Quand j'aurai plus de temps, j'irai dans le sud de la France.",
					tip: '法文 quand 引導未來時間子句也要用未來式！avoir → aurai，aller → irai。'
				},
				{
					type: 'choice',
					prompt: '「明年她將成為一名設計師。」哪個 Futur simple 變化正確？',
					fr: "L'année prochaine, elle sera designer.",
					zh: '明年她將成為設計師。',
					options: [
						"L'année prochaine, elle sera designer.",
						"L'année prochaine, elle êtra designer.",
						"L'année prochaine, elle était designer.",
						"L'année prochaine, elle serait designer."
					],
					answer: "L'année prochaine, elle sera designer.",
					tip: 'être 的簡單未來式詞幹是 ser- → elle sera。'
				},
				{
					type: 'listen',
					prompt: '聽這段口說回答，說話者打算做什麼？',
					fr: "Dès que je recevrai mon diplôme, je postulerai dans une entreprise française.",
					zh: '我一收到證書，就會去法國公司投履歷。',
					options: ['拿到證書後應徵法國公司', '搬回亞洲工作', '先休假三個月環遊歐洲', '報名大學博士班'],
					answer: '拿到證書後應徵法國公司',
					tip: 'dès que = 一…就…；postuler = 應徵職位（B1 職場高頻動詞！）。'
				},
				{
					type: 'order',
					prompt: '重組法文：「明年我將參加 DELF B1 考試。」',
					fr: "L'année prochaine, je passerai le DELF B1.",
					zh: '明年我將參加 DELF B1 考試。',
					words: ["L'année", 'prochaine,', 'je', 'passerai', 'le', 'DELF', 'B1.'],
					answer: "L'année prochaine, je passerai le DELF B1.",
					tip: '注意！passer un examen = 「參加考試」，réussir un examen 才是「考過」！'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「我明天會打電話給你。」',
					fr: "Je te téléphonerai demain.",
					zh: '我明天會打電話給你。',
					answer: "Je te téléphonerai demain.",
					tip: 'téléphoner + ai → je téléphonerai。'
				}
			]
		},

		// ==================== UNIT 6 ====================
		{
			id: 'u06', phase: 1, num: 6, level: 'A2',
			title: '法國生活實戰：禮貌請求與條件式',
			frTitle: 'Demander poliment au conditionnel',
			goal: '在法國行政機關、醫院、租屋溝通時用條件式禮貌表達需求與建議',
			lesson: {
				grammar: '在法國跟行政人員、房東或醫生說話，直接用 je veux（我要）會顯得太生硬！改用現在條件式（Conditionnel présent = 未來式詞幹 + Imparfait 詞尾）立刻變得道地又得體：\n• Je voudrais...（我想要…）\n• Pourriez-vous... ?（請問您能…嗎？）\n• Tu devrais...（你應該…，提建議超好用！）',
				examples: [
					{ fr: "Bonjour, je voudrais prendre rendez-vous pour renouveler ma carte.", zh: '您好，我想預約更新我的居留卡。' },
					{ fr: "Pourriez-vous m'envoyer une attestation de domicile ?", zh: '請問您能寄給我一份居住證明嗎？' },
					{ fr: "Tu devrais vérifier tes documents avant d'y aller.", zh: '你去之前應該先檢查一下文件。' }
				],
				dialogue: [
					{ sp: 'Lin', fr: "Excusez-moi, pourriez-vous répéter plus lentement, s'il vous plaît ?", zh: '不好意思，請問您能說慢一點嗎？' },
					{ sp: 'Agent', fr: "Bien sûr. Il faudrait apporter une photo d'identité et un justificatif.", zh: '當然。您需要帶一張證件照和一份證明文件。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '寫信給房東請他修理暖氣，哪一句最禮貌得體（符合 DELF B1 書信標準）？',
					fr: "Pourriez-vous faire réparer le chauffage dès que possible ?",
					zh: '請問您能否盡快請人修理暖氣？',
					options: [
						"Pourriez-vous faire réparer le chauffage dès que possible ?",
						"Tu dois réparer le chauffage maintenant.",
						"Je veux que tu répares le chauffage vite.",
						"Pouvez-vous avez réparé le chauffage ?"
					],
					answer: "Pourriez-vous faire réparer le chauffage dès que possible ?",
					tip: '正式書信務必用 vous + 條件式 Pourriez-vous...，並用 dès que possible（盡快）。'
				},
				{
					type: 'choice',
					prompt: '給生病的朋友建議：「你應該去看醫生。」',
					fr: "Tu devrais aller voir un médecin.",
					zh: '你應該去看醫生。',
					options: [
						"Tu devrais aller voir un médecin.",
						"Tu devras aller voir un médecin.",
						"Tu devais aller voir un médecin.",
						"Tu as dû aller voir un médecin."
					],
					answer: "Tu devrais aller voir un médecin.",
					tip: 'devoir 的條件式（tu devrais）專門用來「溫和地提建議」。'
				},
				{
					type: 'listen',
					prompt: '聽音檔，這位民眾打電話給行政單位想做什麼？',
					fr: "Bonjour, je souhaiterais reporter mon rendez-vous à la semaine prochaine.",
					zh: '您好，我希望能把預約改期到下週。',
					options: ['把預約改到下週', '確認今天的預約時間', '永久取消申請', '詢問辦公室地址'],
					answer: '把預約改到下週',
					tip: 'je souhaiterais 比 je voudrais 更正式優雅；reporter = 延期／改期。'
				},
				{
					type: 'order',
					prompt: '重組法文：「請問您能重複這句話嗎？」',
					fr: "Pourriez-vous répéter cette phrase, s'il vous plaît ?",
					zh: '請問您能重複這句話嗎？',
					words: ['Pourriez-vous', 'répéter', 'cette', 'phrase,', "s'il", 'vous', 'plaît ?'],
					answer: "Pourriez-vous répéter cette phrase, s'il vous plaît ?",
					tip: '考 DELF 口說聽不懂考官問題時，這句直接救命且不扣分！'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「我想預約星期四。」',
					fr: "Je voudrais prendre rendez-vous jeudi.",
					zh: '我想預約星期四。',
					answer: "Je voudrais prendre rendez-vous jeudi.",
					tip: 'vouloir 條件式 → je voudrais。'
				}
			]
		},

		// ==================== UNIT 7 ====================
		{
			id: 'u07', phase: 2, num: 7, level: 'A2+',
			title: '告別重複！受詞代名詞 le / lui / y / en',
			frTitle: 'Les pronoms compléments (COD, COI, y, en)',
			goal: '用代名詞取代重複名詞，讓句子立刻流暢如母語者',
			lesson: {
				grammar: '進入 A2+ / B1 的關鍵標誌就是「不再重複講同一個名詞」：\n• COD（直接受詞 le/la/les）：Je vois Marie → Je la vois.\n• COI（間接受詞 à + 人 → lui/leur）：Je parle à Paul → Je lui parle.\n• y（取代 à + 地點/事物）：Je vais à Lyon → J\'y vais.\n• en（取代 de + 事物/數量）：Je bois du café → J\'en bois.',
				examples: [
					{ fr: "Tu connais ce film ? — Oui, je l'ai vu hier.", zh: '你知道這部電影嗎？——知道，我昨天看了。' },
					{ fr: "Ma mère m'a appelé, je vais lui répondre ce soir.", zh: '我媽打給我了，我今晚會回她。' },
					{ fr: "Paris ? J'y habite depuis deux ans !", zh: '巴黎？我住在那裡兩年了！' }
				],
				dialogue: [
					{ sp: 'Claire', fr: "Tu prends du sucre dans ton thé ?", zh: '你茶裡加糖嗎？' },
					{ sp: 'Lin', fr: "Non merci, je n'en prends jamais.", zh: '不用謝謝，我從不加（糖）。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '回覆問題："Tu parles souvent à ton frère ?"（你常跟你哥說話嗎？）',
					fr: "Oui, je lui parle tous les dimanches.",
					zh: '是的，我每個星期日都跟他說話。',
					options: [
						"Oui, je lui parle tous les dimanches.",
						"Oui, je le parle tous les dimanches.",
						"Oui, je y parle tous les dimanches.",
						"Oui, j'en parle tous les dimanches."
					],
					answer: "Oui, je lui parle tous les dimanches.",
					tip: 'parler à quelqu\'un（對某人說話）有介系詞 à + 人 → 必須用 COI 代名詞 lui！'
				},
				{
					type: 'choice',
					prompt: '回覆問題："Tu veux encore du gâteau ?"（你還要蛋糕嗎？）',
					fr: "Oui, j'en veux bien un petit morceau !",
					zh: '好呀，我想要一小塊！',
					options: [
						"Oui, j'en veux bien un petit morceau !",
						"Oui, je le veux bien un petit morceau !",
						"Oui, j'y veux bien un petit morceau !",
						"Oui, je lui veux bien un petit morceau !"
					],
					answer: "Oui, j'en veux bien un petit morceau !",
					tip: '看到部分冠詞 du / de la / des 或數量詞（un morceau），一律用 en 代替！'
				},
				{
					type: 'choice',
					prompt: '回覆問題："Tu es déjà allée à Lyon ?"（你去過里昂了嗎？）',
					fr: "Non, je n'y suis jamais allée.",
					zh: '沒有，我從沒去過那裡。',
					options: [
						"Non, je n'y suis jamais allée.",
						"Non, je ne l'ai jamais allée.",
						"Non, je n'en suis jamais allée.",
						"Non, je ne lui suis jamais allée."
					],
					answer: "Non, je n'y suis jamais allée.",
					tip: '地點 à Lyon 用 y 取代，並放在助動詞 suis 之前。'
				},
				{
					type: 'order',
					prompt: '重組法文：「這本書我已經讀過了。」',
					fr: "Ce livre, je l'ai déjà lu.",
					zh: '這本書我已經讀過了。',
					words: ['Ce', 'livre,', 'je', "l'ai", 'déjà', 'lu.'],
					answer: "Ce livre, je l'ai déjà lu.",
					tip: 'COD（le）在母音前縮寫為 l\'，放在助動詞 ai 之前。'
				},
				{
					type: 'listen',
					prompt: '聽對話，說話者到底喜不喜歡喝咖啡？',
					fr: "Le café ? J'en bois deux tasses chaque matin, j'adore ça !",
					zh: '咖啡嗎？我每天早上喝兩杯，超愛的！',
					options: ['非常喜歡，每天早上喝兩杯', '完全不喝咖啡', '只在下午喝一杯', '醫生禁止他喝咖啡'],
					answer: '非常喜歡，每天早上喝兩杯',
					tip: 'j\'en bois deux tasses = 我喝兩杯（咖啡），en 完美取代 du café。'
				}
			]
		},

		// ==================== UNIT 8 ====================
		{
			id: 'u08', phase: 2, num: 8, level: 'A2+',
			title: '把短句變長句：關係代名詞 qui / que / où / dont',
			frTitle: 'Enrichir ses phrases avec qui, que, où, dont',
			goal: '用關係子句自然串聯資訊，達到 B1 句型複雜度門檻',
			lesson: {
				grammar: 'DELF B1 評分表直接看你會不會寫複合句！掌握這四個關係代名詞就能秒升 B1：\n• qui：後面直接接「動詞」（當主詞）→ C\'est une ville qui est calme.\n• que：後面接「主詞 + 動詞」（當直接受詞）→ C\'est le film que j\'adore.\n• où：表「地點或時間」→ Le quartier où j\'habite.\n• dont：取代「de + 名詞」（parler de, avoir besoin de）→ Le livre dont je t\'ai parlé.',
				examples: [
					{ fr: "C'est une application qui m'aide beaucoup à apprendre le français.", zh: '這是一個幫我學法文很大的 App。' },
					{ fr: "Le quartier où j'habite est très calme et agréable.", zh: '我住的街區非常安靜宜人。' },
					{ fr: "Voici le document dont vous avez besoin pour la mairie.", zh: '這是您去市政府需要的文件。' }
				],
				dialogue: [
					{ sp: 'Marc', fr: "C'est quoi ce livre que tu lis ?", zh: '你在讀的這本書是什麼？' },
					{ sp: 'Lin', fr: "C'est le roman dont Claire nous a parlé la semaine dernière !", zh: '就是克萊兒上週跟我們提過的那本小說！' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '填空：「這是一家員工非常親切的麵包店。」C\'est une boulangerie ___ est très accueillante.',
					fr: "C'est une boulangerie qui est très accueillante.",
					zh: '這是一家非常親切的麵包店。',
					options: [
						"C'est une boulangerie qui est très accueillante.",
						"C'est une boulangerie que est très accueillante.",
						"C'est une boulangerie où est très accueillante.",
						"C'est une boulangerie dont est très accueillante."
					],
					answer: "C'est une boulangerie qui est très accueillante.",
					tip: '空格後面直接接動詞 est（缺主詞），所以用 qui！'
				},
				{
					type: 'choice',
					prompt: '填空（B1 高分關鍵！）：「這是我非常引以為傲的計畫。」(être fier de)',
					fr: "C'est un projet dont je suis très fière.",
					zh: '這是我非常引以為傲的計畫。',
					options: [
						"C'est un projet dont je suis très fière.",
						"C'est un projet que je suis très fière.",
						"C'est un projet qui je suis très fière.",
						"C'est un projet où je suis très fière."
					],
					answer: "C'est un projet dont je suis très fière.",
					tip: '片語是 être fier DE quelque chose，只要原動詞帶介系詞 de，關係代名詞必用 dont！'
				},
				{
					type: 'choice',
					prompt: '「我還記得我抵達法國的那一天。」',
					fr: "Je me souviens du jour où je suis arrivée en France.",
					zh: '我記得我抵達法國的那一天。',
					options: [
						"Je me souviens du jour où je suis arrivée en France.",
						"Je me souviens du jour que je suis arrivée en France.",
						"Je me souviens du jour qui je suis arrivée en France.",
						"Je me souviens du jour dont je suis arrivée en France."
					],
					answer: "Je me souviens du jour où je suis arrivée en France.",
					tip: 'où 不只表地點，也用來修飾「時間」（le jour où, l\'année où）！'
				},
				{
					type: 'order',
					prompt: '重組法文：「這就是我剛才跟你需要的文件。」',
					fr: "Voici le document dont j'ai besoin.",
					zh: '這就是我需要的文件。',
					words: ['Voici', 'le', 'document', 'dont', "j'ai", 'besoin.'],
					answer: "Voici le document dont j'ai besoin.",
					tip: 'avoir besoin de → 用 dont 串起來超漂亮！'
				},
				{
					type: 'listen',
					prompt: '聽句子，說話者在稱讚什麼？',
					fr: "La ville où je vis propose beaucoup d'activités culturelles gratuites.",
					zh: '我居住的城市提供很多免費的文化活動。',
					options: ['居住城市的免費文化活動', '新開的法式餐廳', '公司的免費法文課', '火車站的新票價'],
					answer: '居住城市的免費文化活動',
					tip: 'la ville où je vis = 我居住的城市（vivre → je vis）。'
				}
			]
		},

		// ==================== UNIT 9 ====================
		{
			id: 'u09', phase: 2, num: 9, level: 'B1',
			title: '說清原因與結果：邏輯連接詞（上）',
			frTitle: 'Exprimer la cause, la conséquence et le but',
			goal: '用 grâce à / à cause de / donc / par conséquent / afin de 清楚論證原因與結果',
			lesson: {
				grammar: 'DELF B1 寫作與口說不能只會用 parce que！學會這組高分替換：\n• 正面原因：grâce à + 名詞（多虧了…）\n• 負面原因：à cause de + 名詞（因為…壞事）\n• 放句首的原因：Comme + 子句（因為…，永遠放句首！）\n• 結果：donc（所以）、c\'est pourquoi / par conséquent（因此）\n• 目的：pour / afin de + 原形動詞（為了…）',
				examples: [
					{ fr: "Grâce à ma pratique quotidienne, je comprends mieux la radio.", zh: '多虧每天練習，我比較聽得懂廣播了。' },
					{ fr: "Le train a été annulé à cause de la grève.", zh: '火車因為罷工而取消了。' },
					{ fr: "Je prends des cours du soir afin de réussir le DELF B1.", zh: '我上夜間課程以考過 DELF B1。' }
				],
				dialogue: [
					{ sp: 'Paul', fr: "Tu fais beaucoup de progrès en français !", zh: '你法文進步好多！' },
					{ sp: 'Lin', fr: "Merci ! C'est grâce à mes amis français, donc j'ose parler davantage.", zh: '謝謝！多虧我的法國朋友，所以我更敢開口說了。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「多虧了鄰居的幫忙，我很快解決了問題。」（正面原因）',
					fr: "Grâce à l'aide de mon voisin, j'ai vite résolu le problème.",
					zh: '多虧鄰居的幫忙，我很快解決了問題。',
					options: [
						"Grâce à l'aide de mon voisin, j'ai vite résolu le problème.",
						"À cause de l'aide de mon voisin, j'ai vite résolu le problème.",
						"Parce que l'aide de mon voisin, j'ai vite résolu le problème.",
						"Malgré l'aide de mon voisin, j'ai vite résolu le problème."
					],
					answer: "Grâce à l'aide de mon voisin, j'ai vite résolu le problème.",
					tip: 'grâce à 專門表「正面、好的原因」+ 名詞；à cause de 則用於負面原因。'
				},
				{
					type: 'choice',
					prompt: '「因為大眾運輸罷工，我今天只能走路去上班。」',
					fr: "À cause de la grève des transports, j'ai dû marcher jusqu'au travail.",
					zh: '因為交通罷工，我只好走路去上班。',
					options: [
						"À cause de la grève des transports, j'ai dû marcher jusqu'au travail.",
						"Grâce à la grève des transports, j'ai dû marcher jusqu'au travail.",
						"Car la grève des transports, j'ai dû marcher jusqu'au travail.",
						"Afin de la grève des transports, j'ai dû marcher jusqu'au travail."
					],
					answer: "À cause de la grève des transports, j'ai dû marcher jusqu'au travail.",
					tip: '罷工造成不便 → 負面原因用 à cause de + 名詞（la grève）。'
				},
				{
					type: 'choice',
					prompt: '「市中心車子太多，因此市政府決定設立行人徒步區。」哪個連接詞最適合 DELF B1 寫作？',
					fr: "Il y a trop de voitures en centre-ville ; par conséquent, la mairie a créé une zone piétonne.",
					zh: '市中心車太多，因此市政府設立了行人徒步區。',
					options: [
						"Il y a trop de voitures en centre-ville ; par conséquent, la mairie a créé une zone piétonne.",
						"Il y a trop de voitures en centre-ville ; parce que, la mairie a créé une zone piétonne.",
						"Il y a trop de voitures en centre-ville ; afin de, la mairie a créé une zone piétonne.",
						"Il y a trop de voitures en centre-ville ; malgré, la mairie a créé une zone piétonne."
					],
					answer: "Il y a trop de voitures en centre-ville ; par conséquent, la mairie a créé une zone piétonne.",
					tip: 'par conséquent / c\'est pourquoi = 因此（表達「結果」，B1 作文加分利器！）。'
				},
				{
					type: 'order',
					prompt: '重組法文：「我每天聽法文廣播以增進聽力。」',
					fr: "J'écoute la radio afin d'améliorer ma compréhension.",
					zh: '我聽廣播以增進理解力。',
					words: ["J'écoute", 'la', 'radio', 'afin', "d'améliorer", 'ma', 'compréhension.'],
					answer: "J'écoute la radio afin d'améliorer ma compréhension.",
					tip: 'afin de + 原形動詞 = pour + 原形動詞（更正式，B1 寫作首選！）。'
				},
				{
					type: 'listen',
					prompt: '聽句子，為什麼他們取消了野餐？',
					fr: "Comme la météo annonçait un orage, nous avons annulé le pique-nique.",
					zh: '因為氣象預報說有雷雨，我們取消了野餐。',
					options: ['氣象預報會有雷雨', '忘記準備食物', '公園整修沒開', '大家太累了'],
					answer: '氣象預報會有雷雨',
					tip: 'Comme 放句首表原因（= 由於…）；un orage = 雷雨。'
				}
			]
		},

		// ==================== UNIT 10 ====================
		{
			id: 'u10', phase: 2, num: 10, level: 'B1',
			title: '轉折與讓步：讓論點更有層次',
			frTitle: 'Nuancer ses idées : cependant, pourtant, malgré',
			goal: '超越只用 mais，用 cependant / pourtant / malgré / en revanche 寫出 B1 雙面論述',
			lesson: {
				grammar: 'DELF B1 寫作與口說最欣賞「有正反觀點（nuance）」的表達！\n• cependant / pourtant / toutefois（然而，取代一直重複 mais）\n• en revanche / par contre（相反地、不過）\n• malgré + 名詞（儘管…，千萬不要接 que！）\n• même si + 直陳式子句（即使…）',
				examples: [
					{ fr: "Le télétravail fait gagner du temps ; cependant, on peut se sentir isolé.", zh: '遠距工作能省時間；然而，人可能會感到孤立。' },
					{ fr: "Malgré la pluie, beaucoup de personnes sont venues au concert.", zh: '儘管下著雨，還是有很多人來聽音樂會。' },
					{ fr: "Cette ville est chère, en revanche les transports sont excellents.", zh: '這座城市物價貴，相對地交通非常棒。' }
				],
				dialogue: [
					{ sp: 'Claire', fr: "Tu trouves que la vie à Paris est difficile ?", zh: '你覺得在巴黎生活很難嗎？' },
					{ sp: 'Lin', fr: "Les loyers sont élevés, c'est vrai. Pourtant, j'adore la richesse culturelle de cette ville.", zh: '房租確實很高。然而，我很愛這座城市的文化豐富度。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「儘管工作很累，他每晚仍堅持運動。」選出文法正確的句子：',
					fr: "Malgré la fatigue, il fait du sport tous les soirs.",
					zh: '儘管疲憊，他每晚仍做運動。',
					options: [
						"Malgré la fatigue, il fait du sport tous les soirs.",
						"Malgré qu'il est fatigué, il fait du sport tous les soirs.",
						"Cependant la fatigue, il fait du sport tous les soirs.",
						"En revanche la fatigue, il fait du sport tous les soirs."
					],
					answer: "Malgré la fatigue, il fait du sport tous les soirs.",
					tip: '重要鐵則：malgré 後面只能接「名詞」（la fatigue），絕對不要寫 *malgré que！'
				},
				{
					type: 'choice',
					prompt: '「這間公寓很小；然而它地點非常方便。」',
					fr: "Cet appartement est petit ; cependant, il est très bien situé.",
					zh: '這間公寓很小；然而地點非常好。',
					options: [
						"Cet appartement est petit ; cependant, il est très bien situé.",
						"Cet appartement est petit ; par conséquent, il est très bien situé.",
						"Cet appartement est petit ; grâce à, il est très bien situé.",
						"Cet appartement est petit ; afin de, il est très bien situé."
					],
					answer: "Cet appartement est petit ; cependant, il est très bien situé.",
					tip: '前後語意對比轉折 → 使用 cependant（然而）或 pourtant。'
				},
				{
					type: 'choice',
					prompt: '「即使法文文法有時很複雜，我還是很享受學習的過程。」',
					fr: "Même si la grammaire est parfois complexe, j'aime apprendre le français.",
					zh: '即使文法有時複雜，我仍喜歡學法文。',
					options: [
						"Même si la grammaire est parfois complexe, j'aime apprendre le français.",
						"Malgré la grammaire est parfois complexe, j'aime apprendre le français.",
						"Donc la grammaire est parfois complexe, j'aime apprendre le français.",
						"Car la grammaire est parfois complexe, j'aime apprendre le français."
					],
					answer: "Même si la grammaire est parfois complexe, j'aime apprendre le français.",
					tip: 'même si 後面接完整子句（主詞+動詞直陳式），用來表達「即使…也…」。'
				},
				{
					type: 'order',
					prompt: '重組法文：「這家店很貴，相對地品質很棒。」',
					fr: "Ce magasin est cher, en revanche la qualité est excellente.",
					zh: '這家店很貴，相對地品質很棒。',
					words: ['Ce', 'magasin', 'est', 'cher,', 'en', 'revanche', 'la', 'qualité', 'est', 'excellente.'],
					answer: "Ce magasin est cher, en revanche la qualité est excellente.",
					tip: 'en revanche 比口語 par contre 更適合寫在 DELF B1 正式作文裡！'
				},
				{
					type: 'listen',
					prompt: '聽這段觀點陳述，說話者對大城市的整體態度是？',
					fr: "Vivre dans une grande ville est stressant, pourtant cela offre plus d'opportunités professionnelles.",
					zh: '住在大城市壓力大，但能提供更多工作機會。',
					options: ['承認有壓力，但肯定工作機會多', '完全討厭大城市', '認為鄉下工作機會比較多', '認為大城市沒有任何缺點'],
					answer: '承認有壓力，但肯定工作機會多',
					tip: '「先承認一邊，再用 pourtant 轉折出另一面」是 DELF B1 口說滿分套路！'
				}
			]
		},

		// ==================== UNIT 11 ====================
		{
			id: 'u11', phase: 2, num: 11, level: 'A2+',
			title: '比較與選擇：生活、消費與工作',
			frTitle: 'Comparer et justifier un choix',
			goal: '流利運用比較級、最高級與不規則 meilleur / mieux 做生活決策比較',
			lesson: {
				grammar: 'DELF B1 閱讀與口說超常要你比較兩個方案（如火車 vs 飛機、住市區 vs 郊區）！\n• 形容詞比較：plus / moins / aussi + adj. + que\n• 名詞比較：plus de / moins de / autant de + nom + que\n• 必考不規則：bon → meilleur(e)（更好，形容名詞）；bien → mieux（做得更好，修飾動詞）！千萬別說 *plus bon 或 *plus bien！',
				examples: [
					{ fr: "Le train est moins polluant que l'avion.", zh: '火車比飛機更不污染環境。' },
					{ fr: "Aujourd'hui, je parle français mieux qu'il y a six mois.", zh: '我現在法文說得比六個月前更好了。' },
					{ fr: "C'est la meilleure solution pour tout le monde.", zh: '這對大家來說是最好的解決方案。' }
				],
				dialogue: [
					{ sp: 'Marc', fr: "Tu préfères habiter en centre-ville ou en banlieue ?", zh: '你比較喜歡住市中心還是郊區？' },
					{ sp: 'Lin', fr: "La banlieue est plus calme et les logements sont moins chers, mais il y a plus de trajet.", zh: '郊區比較安靜且房租較便宜，但通勤時間比較長。' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「這家餐廳的菜比那家更好吃。」選出正確的比較級：',
					fr: "La cuisine de ce restaurant est meilleure que celle de l'autre.",
					zh: '這家餐廳的料理比另一家更好吃。',
					options: [
						"La cuisine de ce restaurant est meilleure que celle de l'autre.",
						"La cuisine de ce restaurant est plus bonne que celle de l'autre.",
						"La cuisine de ce restaurant est mieux que celle de l'autre.",
						"La cuisine de ce restaurant est plus bien que celle de l'autre."
					],
					answer: "La cuisine de ce restaurant est meilleure que celle de l'autre.",
					tip: '修飾名詞 la cuisine（陰性）用形容詞 meilleur → meilleure；絕不說 *plus bonne！'
				},
				{
					type: 'choice',
					prompt: '「現在我比去年更能聽懂法文新聞了。」',
					fr: "Maintenant, je comprends mieux les actualités que l'an dernier.",
					zh: '現在我比去年更聽得懂新聞了。',
					options: [
						"Maintenant, je comprends mieux les actualités que l'an dernier.",
						"Maintenant, je comprends meilleur les actualités que l'an dernier.",
						"Maintenant, je comprends plus bien les actualités que l'an dernier.",
						"Maintenant, je comprends plus bon les actualités que l'an dernier."
					],
					answer: "Maintenant, je comprends mieux les actualités que l'an dernier.",
					tip: '修飾「動詞」（comprendre）用副詞比較級 mieux（不是 meilleur）！'
				},
				{
					type: 'choice',
					prompt: '「搭火車有跟搭飛機一樣多的優點。」',
					fr: "Prendre le train présente autant d'avantages que l'avion.",
					zh: '搭火車有跟搭飛機一樣多的優點。',
					options: [
						"Prendre le train présente autant d'avantages que l'avion.",
						"Prendre le train présente aussi d'avantages que l'avion.",
						"Prendre le train présente plus avantages que l'avion.",
						"Prendre le train présente mieux d'avantages que l'avion."
					],
					answer: "Prendre le train présente autant d'avantages que l'avion.",
					tip: '名詞同等比較用 autant de + 名詞 + que（形容詞才用 aussi）。'
				},
				{
					type: 'order',
					prompt: '重組法文：「騎腳踏車比開車更環保。」',
					fr: "Le vélo est plus écologique que la voiture.",
					zh: '騎腳踏車比開車更環保。',
					words: ['Le', 'vélo', 'est', 'plus', 'écologique', 'que', 'la', 'voiture.'],
					answer: "Le vélo est plus écologique que la voiture.",
					tip: 'écologique 是 DELF B1 環保主題必背高頻形容詞！'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「這是最好的解決辦法。」',
					fr: "C'est la meilleure solution.",
					zh: '這是最好的解決辦法。',
					answer: "C'est la meilleure solution.",
					tip: 'solution 是陰性名詞 → la meilleure solution。'
				}
			]
		},

		// ==================== UNIT 12 ====================
		{
			id: 'u12', phase: 2, num: 12, level: 'B1',
			title: '如果…就會…：Si 假設句實戰',
			frTitle: 'Formuler des hypothèses avec Si',
			goal: '精通真實條件句與非真實假設句，流暢提出建議與想像未來',
			lesson: {
				grammar: 'DELF B1 必考的「Si 黃金配對公式」（記住這兩條絕不出錯）：\n1. 真實可能：Si + 現在式 → 未來式（或命令式）\n   例：Si tu révises chaque jour, tu réussiras.\n2. 假設／想像（與現在不同）：Si + Imparfait → Conditionnel présent\n   例：Si j\'avais plus de vacances, je voyagerais en train.\n⚠️ 鐵則：Si 後面「永遠不能」直接接未來式或條件式！',
				examples: [
					{ fr: "Si nous prenons le train, nous arriverons plus tôt.", zh: '如果我們搭火車，就會更早到達。' },
					{ fr: "Si j'étais maire de ma ville, je créerais plus de pistes cyclables.", zh: '如果我是市長，我會增設更多腳踏車道。' },
					{ fr: "À ta place, j'accepterais cette proposition.", zh: '換作是你的話，我會接受這個提議。' }
				],
				dialogue: [
					{ sp: 'Paul', fr: "Qu'est-ce que tu ferais si tu gagnais au loto ?", zh: '如果你中樂透會做什麼？' },
					{ sp: 'Lin', fr: "Si je gagnais, j'achèterais une maison en Bretagne et je voyagerais !", zh: '如果我中了，我會在布列塔尼買棟房子並去旅行！' }
				]
			},
			exercises: [
				{
					type: 'choice',
					prompt: '「如果我有更多時間，我會學彈鋼琴。」（假設情況）',
					fr: "Si j'avais plus de temps, j'apprendrais le piano.",
					zh: '如果我有更多時間，我會學鋼琴。',
					options: [
						"Si j'avais plus de temps, j'apprendrais le piano.",
						"Si j'aurais plus de temps, j'apprendrais le piano.",
						"Si j'avais plus de temps, j'apprendrai le piano.",
						"Si j'ai plus de temps, j'apprendrais le piano."
					],
					answer: "Si j'avais plus de temps, j'apprendrais le piano.",
					tip: '口訣：「Si 不愛 -rais」！Si 子句用 Imparfait（avais），主句才用條件式（apprendrais）。'
				},
				{
					type: 'choice',
					prompt: '「如果明天放晴，我們就去公園野餐。」（真實可能）',
					fr: "S'il fait beau demain, nous ferons un pique-nique au parc.",
					zh: '如果明天好天氣，我們就在公園野餐。',
					options: [
						"S'il fait beau demain, nous ferons un pique-nique au parc.",
						"S'il fera beau demain, nous ferons un pique-nique au parc.",
						"Si il fait beau demain, nous faisions un pique-nique au parc.",
						"S'il faisait beau demain, nous ferons un pique-nique au parc."
					],
					answer: "S'il fait beau demain, nous ferons un pique-nique au parc.",
					tip: 'Si + il 必須縮寫成 S\'il；真實條件用「現在式 + 未來式」。'
				},
				{
					type: 'listen',
					prompt: '聽這句建議，說話者如果在對方的位置會怎麼做？',
					fr: "À ta place, je parlerais franchement avec mon responsable dès lundi.",
					zh: '換作是我，我週一就會跟主管坦白談談。',
					options: ['週一直接跟主管坦白溝通', '立刻提出辭職信', '假裝什麼都沒發生', '先請一週病假'],
					answer: '週一直接跟主管坦白溝通',
					tip: 'À ta place + 條件式（換作是我，我會…）是 DELF B1 寫信安慰朋友超實用的開頭！'
				},
				{
					type: 'order',
					prompt: '重組法文：「如果我是市長，我會種更多樹。」',
					fr: "Si j'étais maire, je planterais plus d'arbres.",
					zh: '如果我是市長，我會種更多樹。',
					words: ['Si', "j'étais", 'maire,', 'je', 'planterais', 'plus', "d'arbres."],
					answer: "Si j'étais maire, je planterais plus d'arbres.",
					tip: 'Si + Imparfait (étais) + Conditionnel (planterais)。'
				},
				{
					type: 'dictation',
					prompt: '聽寫：「換作是我，我會接受。」',
					fr: "À ta place, j'accepterais.",
					zh: '換作是我，我會接受。',
					answer: "À ta place, j'accepterais.",
					tip: 'accepter 條件式 → j\'accepterais。'
				}
			]
		}
	];
})();
