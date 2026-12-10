// ===== DELF B1 Exam Studio Data (Reading, Writing 160-word Coach, Speaking 3 Parts) =====
(function () {
	'use strict';

	window.DELF_B1_EXAM = {
		// Reusable B1 connectors & opinion chips for the Writing Coach toolbar
		writingTools: {
			connectors: [
				{ label: "Tout d'abord,", zh: '首先' },
				{ label: "En effet,", zh: '確實／事實上' },
				{ label: "De plus,", zh: '此外' },
				{ label: "Par exemple,", zh: '例如' },
				{ label: "Cependant,", zh: '然而' },
				{ label: "En revanche,", zh: '相對地' },
				{ label: "Malgré cela,", zh: '儘管如此' },
				{ label: "Par conséquent,", zh: '因此' },
				{ label: "À mon avis,", zh: '依我之見' },
				{ label: "Il faut que ", zh: '必須（+虛擬式）' },
				{ label: "Bien que ", zh: '雖然（+虛擬式）' },
				{ label: "En conclusion,", zh: '總結來說' }
			],
			accents: ['à', 'â', 'é', 'è', 'ê', 'ë', 'î', 'ï', 'ô', 'ù', 'û', 'ç', 'œ', 'É', 'È', 'À', 'Ç', '« ', ' »']
		},

		// ---------------- READING (Compréhension des écrits) ----------------
		reading: [
			{
				id: 'r1',
				tag: '市政公告｜環境交通',
				title: 'Une nouvelle zone piétonne au centre-ville',
				text: "À partir du 1er mai, la mairie lance un projet expérimental de six mois : la rue principale du centre-ville sera entièrement réservée aux piétons et aux cyclistes le week-end. L'objectif est double : réduire la pollution sonore et permettre aux familles de se promener en toute sécurité.\n\nCertains commerçants craignaient au départ une baisse de fréquentation. Cependant, plusieurs études menées dans d'autres villes françaises montrent qu'un centre-ville plus calme attire en réalité davantage de clients. Pour faciliter l'accès, deux parkings gratuits ont été aménagés à l'entrée de la ville, reliés au centre par une navette électrique toutes les dix minutes. Les habitants pourront donner leur avis en ligne avant le vote définitif en novembre.",
				vocab: [
					{ fr: 'réservé aux piétons', zh: '僅供行人通行' },
					{ fr: 'la pollution sonore', zh: '噪音污染' },
					{ fr: 'une baisse de fréquentation', zh: '人潮／來客數下降' },
					{ fr: 'une navette électrique', zh: '電動接駁車' }
				],
				questions: [
					{
						q: '這項市中心行人徒步區計畫的實施方式為何？',
						frKey: 'Un projet expérimental de six mois, réservé aux piétons le week-end.',
						options: ['先試辦六個月，且僅限週末實施', '即日起永久全面禁止所有車輛', '只開放給電動汽車與公車', '僅限當地商家員工進入'],
						answer: '先試辦六個月，且僅限週末實施',
						tip: '文中第一段明確提到：un projet expérimental de six mois... le week-end。'
					},
					{
						q: '部分商家原本擔心什麼？研究結果又是如何？',
						frKey: 'Certains commerçants craignaient une baisse de fréquentation, cependant un centre-ville plus calme attire davantage de clients.',
						options: ['擔心客流減少，但其他城市研究顯示反而吸引更多顧客', '擔心停車費太貴，研究也證實生意下降', '擔心接駁車太慢，決定集體反對', '擔心週末太安靜導致治安惡化'],
						answer: '擔心客流減少，但其他城市研究顯示反而吸引更多顧客',
						tip: '注意轉折詞 Cependant：craignaient une baisse de fréquentation，但研究顯示 attire davantage de clients。'
					},
					{
						q: '市政府提出什麼配套措施來方便民眾前往？',
						frKey: "Deux parkings gratuits ont été aménagés à l'entrée de la ville, reliés au centre par une navette électrique toutes les dix minutes.",
						options: ['在城市入口處設兩個免費停車場，並配每 10 分鐘一班的電動接駁車', '發放每人免費腳踏車補助', '降低所有市中心計程車費率', '取消週末所有的公車路線'],
						answer: '在城市入口處設兩個免費停車場，並配每 10 分鐘一班的電動接駁車',
						tip: "原文為 à l'entrée de la ville（在城市入口處）：deux parkings gratuits... reliés au centre par une navette électrique toutes les dix minutes。"
					}
				]
			},
			{
				id: 'r2',
				tag: '職場趨勢｜社會新聞',
				title: 'La semaine de quatre jours séduit les salariés',
				text: "De plus en plus d'entreprises françaises testent la semaine de quatre jours, sans baisse de salaire. Concrètement, les employés travaillent environ trente-deux à trente-cinq heures réparties sur quatre journées, et bénéficient d'un week-end de trois jours.\n\nSelon une enquête récente, 78 % des salariés ayant testé ce rythme se disent moins stressés et plus efficaces au bureau. En effet, sachant qu'ils disposent d'une journée libre supplémentaire, ils limitent les réunions inutiles et se concentrent sur l'essentiel. Toutefois, ce modèle ne convient pas à tous les secteurs : dans les hôpitaux ou les commerces de proximité, l'organisation reste complexe et nécessite souvent de recruter davantage de personnel.",
				vocab: [
					{ fr: 'sans baisse de salaire', zh: '不減薪' },
					{ fr: 'bénéficier de', zh: '享有…' },
					{ fr: 'toutefois', zh: '然而（= cependant）' },
					{ fr: 'recruter du personnel', zh: '招募人員' }
				],
				questions: [
					{
						q: '文中提到的「每週四天工作制」通常包含哪項條件？',
						frKey: "La semaine de quatre jours sans baisse de salaire offre un week-end de trois jours.",
						options: ['薪水不變，且享有三天週末', '薪水減少 20% 換取休假', '每天只需工作四小時', '僅限遠距工作者申請'],
						answer: '薪水不變，且享有三天週末',
						tip: 'sans baisse de salaire（不減薪）+ un week-end de trois jours。'
					},
					{
						q: '為什麼受訪員工在四天工作制下反而更有效率？',
						frKey: "Ils limitent les réunions inutiles et se concentrent sur l'essentiel.",
						options: ['因為減少無效會議並更專注於核心任務', '因為公司規定禁止午休', '因為主管每天加班監督', '因為把所有工作外包給 AI'],
						answer: '因為減少無效會議並更專注於核心任務',
						tip: 'ils limitent les réunions inutiles et se concentrent sur l\'essentiel。'
					},
					{
						q: '文章最後用 Toutefois 指出這項制度的哪個限制？',
						frKey: "Toutefois, dans les hôpitaux ou les commerces de proximité, l'organisation nécessite de recruter davantage de personnel.",
						options: ['醫院與街坊商店等行業排班複雜，常需增聘人力', '所有法國員工都不喜歡四天工作制', '政府法律禁止週五休假', '會讓員工通勤費用增加'],
						answer: '醫院與街坊商店等行業排班複雜，常需增聘人力',
						tip: 'B1 閱讀題特別愛考 Toutefois / Cependant 後面的限制與轉折！'
					}
				]
			},
			{
				id: 'r3',
				tag: '社區生活｜環保互助',
				title: 'Un jardin partagé pour recréer du lien',
				text: "Il y a deux ans, un terrain abandonné près de la gare de Nantes a été transformé en jardin partagé grâce à une association d'habitants. Aujourd'hui, plus de quarante familles y cultivent des tomates, des herbes aromatiques et des fleurs sans aucun produit chimique.\n\nAu-delà des récoltes, ce lieu est devenu un véritable espace de rencontre entre générations. « Avant, je connaissais à peine mes voisins d'immeuble. Maintenant, on échange des recettes et des outils chaque samedi matin », raconte Sophie, retraitée. Face à ce succès, la mairie envisage de financer trois autres potagers urbains d'ici l'année prochaine afin d'encourager l'alimentation locale et la solidarité.",
				vocab: [
					{ fr: 'un terrain abandonné', zh: '廢棄空地' },
					{ fr: 'un jardin partagé', zh: '社區共享菜園' },
					{ fr: 'au-delà de', zh: '除了…之外、超越…' },
					{ fr: 'envisager de + V', zh: '打算、考慮做…' }
				],
				questions: [
					{
						q: '這座南特（Nantes）的共享菜園是如何誕生的？',
						frKey: "Un terrain abandonné a été transformé en jardin partagé grâce à une association d'habitants.",
						options: ['由居民協會把車站旁的廢棄空地改造而成', '由連鎖超市出資興建來販售蔬菜', '原本就是國家植物園的一部分', '由觀光客募資建造的公園'],
						answer: '由居民協會把車站旁的廢棄空地改造而成',
						tip: 'un terrain abandonné... a été transformé grâce à une association d\'habitants。'
					},
					{
						q: '退休居民 Sophie 分享的最大收穫是什麼？',
						frKey: "Avant, je connaissais à peine mes voisins. Maintenant, on échange des recettes et des outils chaque samedi matin.",
						options: ['原本幾乎不認識鄰居，現在每週六早上會一起交流食譜與工具', '靠賣菜賺進可觀收入', '每天獨自在安靜的菜園避免見人', '決定搬離原本的公寓'],
						answer: '原本幾乎不認識鄰居，現在每週六早上會一起交流食譜與工具',
						tip: 'je connaissais à peine mes voisins（幾乎不認識）→ on échange des recettes et des outils。'
					},
					{
						q: '看到這項成功後，市政府計畫怎麼做？',
						frKey: "La mairie envisage de financer trois autres potagers urbains d'ici l'année prochaine.",
						options: ['明年以前再資助興建三座城市菜園', '把這塊地收回蓋停車場', '向每個家庭收取高額租金', '禁止民眾自己種植蔬果'],
						answer: '明年以前再資助興建三座城市菜園',
						tip: 'la mairie envisage de financer trois autres potagers urbains d\'ici l\'année prochaine。'
					}
				]
			},
			{
				id: 'r4',
				tag: '消費文化｜永續生活',
				title: 'Pourquoi la seconde main séduit-elle autant ?',
				text: "Acheter des vêtements, des meubles ou des téléphones reconditionnés n'est plus réservé aux petits budgets. En France, près d'un consommateur sur deux déclare avoir acheté au moins un article d'occasion au cours de l'année écoulée.\n\nDeux raisons principales expliquent cette tendance. D'une part, face à la hausse des prix, la seconde main permet de faire de réelles économies tout en accédant à des produits de bonne qualité. D'autre part, la conscience écologique progresse : prolonger la durée de vie d'un objet réduit considérablement son empreinte carbone. Pour les spécialistes, il ne s'agit pas d'une simple mode passagère, mais d'une transformation durable de nos habitudes de consommation.",
				vocab: [
					{ fr: 'reconditionné', zh: '整新機／翻新過的' },
					{ fr: "d'occasion / de seconde main", zh: '二手的' },
					{ fr: 'la hausse des prix', zh: '物價上漲' },
					{ fr: "l'empreinte carbone", zh: '碳足跡' }
				],
				questions: [
					{
						q: '目前法國購買二手或整新商品的普遍程度如何？',
						frKey: "En France, près d'un consommateur sur deux a acheté au moins un article d'occasion cette année.",
						options: ['將近一半的法國消費者在過去一年買過至少一件二手品', '只有預算極低的學生會買二手品', '不到 5% 的人願意嘗試', '僅限購買二手書籍'],
						answer: '將近一半的法國消費者在過去一年買過至少一件二手品',
						tip: 'près d\'un consommateur sur deux = 幾乎每兩位消費者中就有一位（近 50%）。'
					},
					{
						q: '文中歸納出推動二手風潮的哪兩大主因？',
						frKey: "D'une part, la seconde main permet de faire des économies ; d'autre part, elle réduit l'empreinte carbone.",
						options: ['省錢對抗物價上漲，以及環保意識抬頭降低碳足跡', '新商品全面缺貨，以及政府強制規定', '二手商品比新品更貴更能炫耀', '網路商店關閉只能逛跳蚤市場'],
						answer: '省錢對抗物價上漲，以及環保意識抬頭降低碳足跡',
						tip: '抓文章骨架關鍵詞：D\'une part（省錢 faire des économies）+ D\'autre part（環保 conscience écologique）。'
					},
					{
						q: '專家對這個現象的長期判斷是什麼？',
						frKey: "Il ne s'agit pas d'une simple mode passagère, mais d'une transformation durable.",
						options: ['不是一時流行，而是消費習慣的持久轉變', '明年物價下跌後就會立刻消失', '只會流行於巴黎市中心', '會導致所有品牌倒閉'],
						answer: '不是一時流行，而是消費習慣的持久轉變',
						tip: 'il ne s\'agit pas d\'une simple mode passagère, mais d\'une transformation durable。'
					}
				]
			}
		],

		// ---------------- WRITING (Production écrite — 160-180 mots) ----------------
		writing: [
			{
				id: 'w1',
				type: '正式書信（Lettre formelle）',
				title: '寫信給市長：建議增設腳踏車道與街區綠地',
				targetMin: 160,
				targetMax: 180,
				prompt: "Vous habitez dans une ville où il y a beaucoup de voitures et peu d'espaces verts. Vous écrivez au maire de votre ville pour expliquer les problèmes rencontrés au quotidien, proposer deux solutions concrètes (pistes cyclables, parc, transports) et expliquer pourquoi ces changements amélioreraient la vie des habitants. (160 à 180 mots)",
				promptZh: '你住的城市車流量大、綠地很少。請寫一封正式信件給市長，說明居民日常遇到的困擾，提出兩個具體建議（腳踏車道、公園或交通），並說明這些改善為何能提升生活品質（目標 160–180 字）。',
				checklist: [
					'使用正式稱呼（Monsieur le Maire,）與結尾敬語（Veuillez agréer...）',
					'描述至少兩個目前困擾（噪音、空污、危險）',
					'提出兩個具體改善方案並用連接詞銜接（Tout d\'abord, De plus, Par conséquent）',
					'至少使用一個條件式（Pourriez-vous / Il faudrait）或虛擬式（Il faut que）'
				],
				modelEssay: "Monsieur le Maire,\n\nHabitant dans le quartier de la gare depuis deux ans, je me permets de vous écrire afin d'attirer votre attention sur la circulation très dense dans nos rues.\n\nTout d'abord, le nombre important de voitures provoque chaque matin des embouteillages et une pollution sonore pénible pour les familles. De plus, l'absence de pistes cyclables sécurisées décourage de nombreux habitants d'utiliser le vélo pour aller au travail.\n\nPar conséquent, je souhaiterais vous proposer deux solutions concrètes. Premièrement, il faudrait aménager une véritable piste cyclable reliant notre quartier au centre-ville. Deuxièmement, la création d'un petit parc sur le terrain libre près de l'école offrirait un espace de détente indispensable aux enfants comme aux personnes âgées.\n\nÀ mon avis, bien que ces travaux demandent un investissement initial, ils amélioreraient durablement notre qualité de vie et l'attractivité de la commune.\n\nEn espérant que ma proposition retiendra votre attention, je vous prie d'agréer, Monsieur le Maire, l'expression de mes salutations distinguées.\n\nLin",
				modelZh: '【範文亮點】共約 172 字：具備標準法國正式信件首尾格式（je me permets de vous écrire / salutations distinguées），清楚分段使用 Tout d\'abord、De plus、Par conséquent、À mon avis，更漂亮地帶入條件式（je souhaiterais / il faudrait）與讓步虛擬式（bien que... demandent）！'
			},
			{
				id: 'w2',
				type: '論壇觀點回覆（Essai / Forum）',
				title: '論壇辯論：遠距工作是進步還是讓人更孤立？',
				targetMin: 160,
				targetMax: 180,
				prompt: "Sur un forum français consacré au monde du travail, un internaute écrit : « Je trouve que le télétravail isole les employés et détruit l'esprit d'équipe. Il vaudrait mieux revenir au bureau à 100 %. » Vous répondez sur le forum en donnant votre opinion nuancée, avec des exemples précis. (160 à 180 mots)",
				promptZh: '法國職場論壇有網友說：「我覺得遠距工作讓員工孤立並破壞團隊精神，最好 100% 回辦公室。」請在論壇回覆你的雙面觀點與具體例子（目標 160–180 字）。',
				checklist: [
					'先同理或回應對方觀點（Je comprends ton point de vue, cependant...）',
					'列出遠距工作的 1–2 個優點（省通勤、兼顧生活）',
					'承認潛在缺點並提出折衷方案（如混合辦公 travail hybride）',
					'使用至少 3 個 B1 邏輯連接詞與清楚結論'
				],
				modelEssay: "Bonjour à tous,\n\nJe comprends tout à fait ton inquiétude concernant le manque de lien social. En effet, lorsqu'on travaille seul chez soi toute la semaine, il est parfois difficile de garder la motivation et d'échanger spontanément avec ses collègues.\n\nCependant, je ne pense pas qu'il faille supprimer complètement le télétravail. Tout d'abord, cette organisation permet de gagner beaucoup de temps de trajet, ce qui réduit le stress quotidien et aide à mieux concilier vie professionnelle et vie familiale. De plus, certaines tâches qui demandent une grande concentration sont souvent plus faciles à réaliser au calme, loin du bruit d'un bureau partagé.\n\nÀ mon avis, la meilleure solution reste le travail hybride : par exemple, deux jours à la maison et trois jours au bureau. Ainsi, chacun profite de la flexibilité tout en maintenant un véritable esprit d'équipe.\n\nEn conclusion, plutôt que d'opposer les deux modèles, il vaut mieux trouver un équilibre adapté à chaque métier. Et vous, qu'en pensez-vous ?",
				modelZh: '【範文亮點】共約 168 字：先同理對手（Je comprends tout à fait），再用否定虛擬式（je ne pense pas qu\'il faille）切入反面論證，提出混合辦公折衷解方，結尾自然呼應論壇互動！'
			},
			{
				id: 'w3',
				type: '給法國朋友的信（Courriel amical）',
				title: '回信給朋友：給他「搬到新城市工作」的建議',
				targetMin: 160,
				targetMax: 180,
				prompt: "Votre ami français Thomas hésite à accepter une offre d'emploi très intéressante à Lyon, car il a peur de quitter ses amis et sa routine à Paris. Vous lui écrivez un courriel pour le rassurer, partager votre propre expérience d'adaptation à une nouvelle ville et lui donner des conseils pratiques. (160 à 180 mots)",
				promptZh: '你的法國朋友 Thomas 猶豫要不要接受里昂的好工作，因為害怕離開巴黎的朋友與熟悉圈子。請寫一封電子郵件安慰他、分享你自己適應新環境的親身經歷，並給出實用建議（目標 160–180 字）。',
				checklist: [
					'親切自然的朋友開頭與結尾（Salut Thomas / À très bientôt）',
					'運用過去雙時態（Imparfait + Passé composé）分享自身適應經驗',
					'使用條件式提建議（À ta place, je... / Tu devrais...）',
					'使用鼓勵的話語與邏輯連接詞'
				],
				modelEssay: "Salut Thomas,\n\nMerci pour ton message ! Je comprends tout à fait ton hésitation : quitter sa ville et ses habitudes fait toujours un peu peur au début. Pourtant, à ta place, j'accepterais cette belle opportunité !\n\nTu sais, quand je suis arrivée en France, j'étais moi aussi très stressée car je ne connaissais presque personne. Au début, j'ai vécu un petit choc culturel et ma famille me manquait beaucoup. Cependant, grâce à mon travail et aux activités de quartier, j'ai vite rencontré des gens formidables. Aujourd'hui, cette expérience m'a permis de gagner en confiance et d'élargir mes horizons.\n\nDe plus, Lyon est une ville très agréable et vivante, et elle n'est qu'à deux heures de Paris en TGV ! Tu pourras donc revenir facilement le week-end. Je te conseille de t'inscrire dans un club de sport ou une association dès ton arrivée pour te faire de nouveaux amis.\n\nJe suis sûre que tu ne le regretteras pas. Tiens-moi au courant de ta décision !\n\nBises,\nLin",
				modelEssayMasc: "Salut Thomas,\n\nMerci pour ton message ! Je comprends tout à fait ton hésitation : quitter sa ville et ses habitudes fait toujours un peu peur au début. Pourtant, à ta place, j'accepterais cette belle opportunité !\n\nTu sais, quand je suis arrivé en France, j'étais moi aussi très stressé car je ne connaissais presque personne. Au début, j'ai vécu un petit choc culturel et ma famille me manquait beaucoup. Cependant, grâce à mon travail et aux activités de quartier, j'ai vite rencontré des gens formidables. Aujourd'hui, cette expérience m'a permis de gagner en confiance et d'élargir mes horizons.\n\nDe plus, Lyon est une ville très agréable et vivante, et elle n'est qu'à deux heures de Paris en TGV ! Tu pourras donc revenir facilement le week-end. Je te conseille de t'inscrire dans un club de sport ou une association dès ton arrivée pour te faire de nouveaux amis.\n\nJe suis sûr que tu ne le regretteras pas. Tiens-moi au courant de ta décision !\n\nBises,\nLin",
				modelZh: '【範文亮點】共約 173 字：巧妙結合了親身赴法經驗（Imparfait + Passé composé 自然交錯）、À ta place 條件式建議、grâce à / cependant / de plus 連接詞，既真誠又完全踩中 B1 評分點！'
			},
			{
				id: 'w4',
				type: '讀者投書（Article / Courrier des lecteurs）',
				title: '該不該在學校與聚餐時限制智慧型手機？',
				targetMin: 160,
				targetMax: 180,
				prompt: "Un magazine français lance un débat : « Les smartphones prennent-ils trop de place dans nos vies ? Faut-il fixer des limites à l'école et en famille ? » Vous écrivez un texte argumenté pour partager votre point de vue et proposer des solutions réalistes. (160 à 180 mots)",
				promptZh: '一份法國雜誌發起討論：「智慧型手機是否佔據我們太多生活？學校與家庭該訂定限制嗎？」請寫一篇有條理的觀點文章並提出務實做法（目標 160–180 字）。',
				checklist: [
					'用 D\'un côté... d\'un autre côté... 呈現手機的利與弊',
					'清楚表明個人立場（À mon avis / Selon moi）',
					'舉出具體生活例子與可行建議（如吃飯不滑手機、睡前關通知）',
					'字數落在 160–180 字區間並有總結段'
				],
				modelEssay: "Aujourd'hui, le smartphone est devenu un objet indispensable dont il est presque impossible de se passer. D'un côté, il présente de nombreux avantages : il nous permet de rester en contact avec nos proches, de trouver rapidement un itinéraire ou même d'apprendre une langue étrangère.\n\nD'un autre côté, je constate que nous passons souvent trop de temps devant les écrans. Par exemple, il est de plus en plus fréquent de voir des amis au restaurant qui regardent leur téléphone au lieu de discuter. Chez les jeunes, cet usage excessif peut aussi nuire à la concentration en classe et à la qualité du sommeil.\n\nCependant, je ne crois pas qu'une interdiction totale soit réaliste. À mon avis, il vaut mieux éduquer chacun à un usage raisonnable. En famille, on pourrait décider de poser les téléphones pendant les repas et une heure avant de dormir. En conclusion, le smartphone doit rester un outil utile, et non devenir le centre de nos journées.",
				modelZh: '【範文亮點】共約 169 字：開頭就亮出關係代名詞 dont，中段用 D\'un côté / D\'un autre côté 對比並舉餐廳實例，第三段用否定虛擬式（je ne crois pas que... soit）帶出務實解法，結構無懈可擊！'
			}
		],

		// ---------------- SPEAKING (Production orale — 3 Parts) ----------------
		speaking: [
			{
				id: 's1', part: 'Part 1｜考官問答（2–3 分鐘）',
				title: '介紹你自己、在法國的生活與學習動機',
				prompt: "Pouvez-vous vous présenter, parler de votre arrivée en France et expliquer pourquoi vous souhaitez obtenir le DELF B1 ?",
				promptZh: '請自我介紹、談談你來到法國的經歷，以及為什麼想考取 DELF B1。',
				outline: ['姓名、來自哪裡、目前住在法國哪裡', '回憶剛到法國時的感受（Imparfait + Passé composé）', '目前學法文的方法與拿到 B1 後的具體目標（Futur simple）'],
				keyPhrases: ["Je suis arrivée en France il y a...", "Au début, c'était difficile de..., mais grâce à...", "J'aimerais obtenir le DELF B1 afin de..."],
				keyPhrasesMasc: ["Je suis arrivé en France il y a...", "Au début, c'était difficile de..., mais grâce à...", "J'aimerais obtenir le DELF B1 afin de..."],
				modelAnswer: "Bonjour ! Je m'appelle Lin, je viens de Taïwan et j'habite en France maintenant. Quand je suis arrivée, j'ai d'abord passé le niveau A1 avec l'OFII. Au début, je comprenais peu de choses quand les gens parlaient vite, alors j'ai décidé de pratiquer un peu chaque jour en écoutant des podcasts et en discutant avec mes voisins. Aujourd'hui, je prépare le DELF B1 afin d'être pleinement autonome dans ma vie quotidienne et professionnelle en France.",
				modelAnswerMasc: "Bonjour ! Je m'appelle Lin, je viens de Taïwan et j'habite en France maintenant. Quand je suis arrivé, j'ai d'abord passé le niveau A1 avec l'OFII. Au début, je comprenais peu de choses quand les gens parlaient vite, alors j'ai décidé de pratiquer un peu chaque jour en écoutant des podcasts et en discutant avec mes voisins. Aujourd'hui, je prépare le DELF B1 afin d'être pleinement autonome dans ma vie quotidienne et professionnelle en France."
			},
			{
				id: 's2', part: 'Part 1｜考官問答（2–3 分鐘）',
				title: '談談一個讓你印象深刻的旅行或文化體驗',
				prompt: "Racontez un voyage ou une expérience culturelle qui vous a particulièrement marqué(e).",
				promptZh: '分享一次讓你特別印象深刻的旅行或文化經驗。',
				outline: ['時間、地點、和誰一起去', '當時的環境氣氛（Imparfait）與難忘事件（Passé composé）', '為什麼這次經驗讓你成長或印象深刻'],
				keyPhrases: ["L'année dernière, je suis allée à...", "Ce qui m'a le plus marquée, c'est...", "Grâce à ce voyage, j'ai découvert que..."],
				keyPhrasesMasc: ["L'année dernière, je suis allé à...", "Ce qui m'a le plus marqué, c'est...", "Grâce à ce voyage, j'ai découvert que..."],
				modelAnswer: "L'été dernier, je suis allée visiter la Bretagne pendant quatre jours. Il faisait très beau et l'atmosphère au bord de la mer était vraiment paisible. Ce qui m'a le plus marquée, c'est l'accueil chaleureux des habitants : un soir, nous avons discuté pendant deux heures avec les propriétaires d'une petite crêperie locale. Grâce à ce voyage, j'ai découvert une autre facette de la culture française, loin du rythme rapide des grandes villes.",
				modelAnswerMasc: "L'été dernier, je suis allé visiter la Bretagne pendant quatre jours. Il faisait très beau et l'atmosphère au bord de la mer était vraiment paisible. Ce qui m'a le plus marqué, c'est l'accueil chaleureux des habitants : un soir, nous avons discuté pendant deux heures avec les propriétaires d'une petite crêperie locale. Grâce à ce voyage, j'ai découvert une autre facette de la culture française, loin du rythme rapide des grandes villes."
			},
			{
				id: 's3', part: 'Part 2｜互動角色扮演（3–4 分鐘）',
				title: '說服猶豫的朋友週末一起參加淨灘／環保志工',
				prompt: "Vous voulez participer à une journée de nettoyage d'un parc avec une association ce dimanche. Vous essayez de convaincre votre ami(e) (l'examinateur) de venir avec vous, mais il/elle préfère dormir tard et rester chez lui/elle.",
				promptZh: '這週日你想參加協會的公園清潔日，請說服想在家補眠的朋友（考官）跟你一起去。考官會不斷找藉口推辭，你要禮貌回應並找出折衷方案！',
				outline: ['熱情邀請並說明活動只需半天且很有意義', '考官說太累 → 先同理，再提議「活動只有兩小時，結束後我請你吃早午餐！」', '考官擔心天氣或無聊 → 強調可以認識新朋友、若下雨就改期'],
				keyPhrases: ["Je comprends que tu sois fatigué, mais...", "Et si on n'y restait que deux heures ?", "Après l'activité, je t'invite à prendre un café !"],
				modelAnswer: "Salut ! Ce dimanche matin, une association du quartier organise une petite opération pour nettoyer le parc. Ça te dirait de venir avec moi ? Je comprends tout à fait que tu veuilles te reposer après ta semaine de travail, mais ça ne dure que de 10 h à midi ! En plus, c'est une super occasion de prendre l'air et de rencontrer des voisins sympas. Et si on faisait un compromis : on aide pendant une heure et demie, et ensuite je t'invite à déjeuner dans la nouvelle boulangerie !"
			},
			{
				id: 's4', part: 'Part 2｜互動角色扮演（3–4 分鐘）',
				title: '向房東反映公寓暖氣故障並協商盡快處理',
				prompt: "Depuis trois jours, le chauffage de votre appartement ne fonctionne plus et il fait très froid. Vous appelez votre propriétaire (l'examinateur), qui vous dit qu'il est trop occupé cette semaine et vous propose d'attendre lundi prochain.",
				promptZh: '公寓暖氣壞了三天非常冷，你打給房東（考官），但房東說這週太忙要你等到下週一。請禮貌但堅定地協商提早解決方案！',
				outline: ['禮貌寒暄＋說明情況與嚴重性（已經三天、晚上很冷）', '對方要拖到下週一 → 禮貌反對（Je comprends que vous soyez occupé, cependant...）', '提出折衷方案：我可以直接聯絡技師並把發票給您，或者請您先借我一台電暖器！'],
				keyPhrases: ["Je comprends que vous soyez très occupé, cependant...", "Il est vraiment difficile d'attendre jusqu'à lundi.", "Je peux appeler un technicien moi-même si vous êtes d'accord."],
				modelAnswer: "Bonjour Monsieur, je vous appelle au sujet du chauffage qui ne fonctionne plus depuis mardi. Il fait à peine quinze degrés dans le salon le soir. Je comprends tout à fait que vous ayez un emploi du temps chargé cette semaine, cependant il est vraiment impossible d'attendre jusqu'à lundi avec ce froid. Pour vous faire gagner du temps, je propose un compromis : si vous me donnez le numéro de votre chauffagiste, je peux prendre rendez-vous moi-même pour demain, ou bien pourriez-vous me prêter un radiateur électrique en attendant ?"
			},
			{
				id: 's5', part: 'Part 3｜觀點陳述（5–7 分鐘）',
				title: '我們應該減少搭短程飛機、改搭火車嗎？',
				prompt: "Document déclencheur : « Pour lutter contre le réchauffement climatique, la France a interdit certains vols intérieurs courts lorsqu'une alternative en train de moins de 2 h 30 existe. » Qu'en pensez-vous ?",
				promptZh: '引導短文：為了對抗氣候暖化，法國禁止部分「火車 2.5 小時內可達」的國內短程航班。請發表 3 分鐘有結構的個人觀點！',
				outline: ['1. 引題＋表明立場：這是個正確方向，但需搭配火車票價改革', '2. 論點一（支持）：火車碳排低很多、市中心直達省去機場安檢時間', '3. 論點二（保留／限制）：但高鐵 TGV 票價有時比廉航還貴，對家庭是負擔', '4. 結論：應該鼓勵搭火車，同時政府與鐵路公司需提供更親民的票價'],
				keyPhrases: ["Ce texte aborde la question de...", "Tout d'abord, le train est beaucoup moins polluant...", "En revanche, le prix des billets reste un obstacle...", "En conclusion, je suis convaincue que..."],
				keyPhrasesMasc: ["Ce texte aborde la question de...", "Tout d'abord, le train est beaucoup moins polluant...", "En revanche, le prix des billets reste un obstacle...", "En conclusion, je suis convaincu que..."],
				modelAnswer: "Cet article aborde une question très actuelle : faut-il remplacer les vols courts par le train pour protéger l'environnement ? À mon avis, c'est une mesure positive, à condition de rendre le train plus accessible.\n\nTout d'abord, prendre le train réduit considérablement les émissions de carbone. De plus, c'est souvent plus pratique : les gares se trouvent en centre-ville et l'on perd moins de temps aux contrôles de sécurité qu'à l'aéroport.\n\nCependant, je comprends aussi les critiques de certains voyageurs. En effet, les billets de TGV sont parfois beaucoup plus chers que les billets d'avion, surtout lorsqu'on réserve à la dernière minute. Par conséquent, il faut que l'État et la SNCF proposent des tarifs plus abordables pour les familles et les jeunes.\n\nEn conclusion, bien que le changement d'habitudes prenne du temps, privilégier le train pour les trajets courts est essentiel pour l'avenir de notre planète."
			},
			{
				id: 's6', part: 'Part 3｜觀點陳述（5–7 分鐘）',
				title: '花時間學一門外語，在 AI 翻譯時代還重要嗎？',
				prompt: "Document déclencheur : « Grâce aux applications de traduction instantanée, certains pensent qu'il n'est plus vraiment utile de passer des années à apprendre une langue étrangère. » Partagez-vous cet avis ?",
				promptZh: '引導短文：有了即時翻譯 App，有人認為不再需要花好幾年學外語。你同意這個看法嗎？請發表有結構的觀點！',
				outline: ['1. 引題＋清楚反對：翻譯工具雖方便，但永遠無法取代親自學會一門語言', '2. 論點一（人際與文化）：語言不只是字面翻譯，還包含幽默、文化與情感連結', '3. 論點二（生活與職涯自主）：在緊急狀況、職場或交朋友時，自己開口才有真正自主權', '4. 結論：可以把 AI 當作輔助學習的好幫手，而不是放棄學語言的理由'],
				keyPhrases: ["Je ne partage pas cet avis...", "Certes, les applications sont utiles en voyage, cependant...", "Apprendre une langue permet de comprendre une culture de l'intérieur.", "En résumé, la technologie est un outil, pas un remplaçant."],
				modelAnswer: "Ce document pose une question très intéressante à l'ère du numérique : les outils de traduction rendent-ils l'apprentissage des langues inutile ? Personnellement, je ne partage pas du tout cet avis.\n\nCertes, les applications de traduction sont très pratiques pour dépanner en vacances ou comprendre un panneau rapidement. Cependant, elles ne peuvent pas remplacer une véritable communication humaine. Tout d'abord, une langue reflète une culture, un humour et une façon de penser que la machine ne saisit pas toujours. De plus, lorsqu'on vit dans un pays étranger, parler la langue soi-même est indispensable pour nouer de vraies amitiés et être autonome au travail.\n\nEn conclusion, je pense que la technologie doit rester un allié pour progresser plus vite, mais elle ne remplacera jamais le plaisir et la liberté de s'exprimer directement dans une autre langue."
			}
		],

		// ---------------- LISTENING (Compréhension de l'oral — 3 Exercises) ----------------
		listening: [
			{
				id: 'l1',
				tag: '題組 1｜短對話（職場與生活）',
				durationNote: '建議作答：5 分鐘（正式考播放兩次）',
				title: '同事討論換部門與居家辦公安排',
				transcript: "Julien : Salut Camille ! Tu as l'air vraiment contente aujourd'hui. Il s'est passé quelque chose ?\nCamille : Oui ! Je viens d'avoir la réponse des ressources humaines : ma demande de changement de service a été acceptée. Dès le mois prochain, je rejoins l'équipe communication.\nJulien : Félicitations ! Mais tu vas garder tes deux jours de télétravail par semaine ?\nCamille : Pas tout à fait. Pendant les deux premiers mois, je devrai venir au bureau quatre jours sur cinq pour suivre la formation avec ma nouvelle responsable. Ensuite, je pourrai reprendre deux jours à la maison.\nJulien : C'est plutôt raisonnable. Et ton salaire change un peu ?\nCamille : Le salaire fixe reste le même pour l'instant, mais j'aurai une prime annuelle plus intéressante et surtout des horaires beaucoup plus flexibles le vendredi.",
				vocab: [
					{ fr: 'les ressources humaines (RH)', zh: '人力資源部' },
					{ fr: 'un changement de service', zh: '轉調部門' },
					{ fr: 'une prime annuelle', zh: '年度獎金' },
					{ fr: 'des horaires flexibles', zh: '彈性工時' }
				],
				questions: [
					{
						q: 'Camille 今天為什麼看起來非常開心？',
						frKey: 'Ma demande de changement de service a été acceptée par les ressources humaines.',
						options: ['人資核准了她下個月轉調至公關傳播部門的申請', '她剛獲得加薪 30% 的通知', '她即將離職搬去國外', '她贏得了公司的抽獎假期'],
						answer: '人資核准了她下個月轉調至公關傳播部門的申請',
						tip: '聽關鍵詞：ma demande de changement de service a été acceptée → l\'équipe communication。'
					},
					{
						q: '轉調後前兩個月，她的進辦公室安排是什麼？',
						frKey: 'Pendant les deux premiers mois, je devrai venir au bureau quatre jours sur cinq pour suivre la formation.',
						options: ['每週需進辦公室四天以完成新主管帶領的培訓', '完全改為 100% 遠距辦公', '每天都要加班到晚上八點', '每週只需要上班三天'],
						answer: '每週需進辦公室四天以完成新主管帶領的培訓',
						tip: 'quatre jours sur cinq = 每週五天中有四天進辦公室，之後才能恢復兩天居家。'
					},
					{
						q: '關於薪資與福利，Camille 提到什麼變化？',
						frKey: 'Le salaire fixe reste le même, mais une prime annuelle plus intéressante et des horaires flexibles le vendredi.',
						options: ['底薪暫時不變，但年度獎金更優渥且週五工時更彈性', '底薪立刻調漲 500 歐元', '取消所有年度獎金換取休假', '週末必須輪班支援'],
						answer: '底薪暫時不變，但年度獎金更優渥且週五工時更彈性',
						tip: '注意轉折詞 mais：le salaire fixe reste le même, mais une prime annuelle plus intéressante。'
					}
				]
			},
			{
				id: 'l2',
				tag: '題組 2｜短對話（日常服務協商）',
				durationNote: '建議作答：5 分鐘（正式考播放兩次）',
				title: '在法國家電行退換故障咖啡機',
				transcript: "Vendeur : Bonjour Madame, que puis-je faire pour vous ?\nCliente : Bonjour Monsieur. J'ai acheté cette machine à café dans votre magasin samedi dernier, mais depuis hier matin elle fuit complètement par le dessous.\nVendeur : Je suis vraiment désolé pour ce souci. Avez-vous gardé votre ticket de caisse et l'emballage d'origine ?\nCliente : Oui, voici la facture sur mon téléphone, et la boîte est juste là. Est-ce que je pourrais obtenir un remboursement ?\nVendeur : Comme le produit a été utilisé, notre politique habituelle est plutôt de faire un échange immédiat contre un modèle neuf, ou de vous proposer un avoir valable six mois.\nCliente : En fait, j'aimerais vraiment un appareil fiable dès cette semaine. Si vous avez exactement le même modèle en stock et qu'on peut le tester rapidement, l'échange me convient très bien.\nVendeur : Parfait, je vérifie tout de suite en réserve : il nous en reste deux !",
				vocab: [
					{ fr: 'fuir (elle fuit)', zh: '漏水／外漏' },
					{ fr: 'le ticket de caisse / la facture', zh: '收據／發票' },
					{ fr: 'un avoir', zh: '商店抵用券（非現金退款）' },
					{ fr: 'en stock / en réserve', zh: '有現貨／在倉庫裡' }
				],
				questions: [
					{
						q: '這名顧客回到家電行的原因是什麼？',
						frKey: "J'ai acheté cette machine à café samedi dernier, mais elle fuit complètement par le dessous.",
						options: ['上週六買的咖啡機從昨天早上起底部嚴重漏水', '她買錯了咖啡機的顏色想換黑色', '咖啡機缺少使用說明書', '她想購買額外的咖啡豆折扣組'],
						answer: '上週六買的咖啡機從昨天早上起底部嚴重漏水',
						tip: 'elle fuit complètement par le dessous = 從底部整個漏水。'
					},
					{
						q: '店員一開始對「退款」請求的回應是什麼？',
						frKey: "Notre politique habituelle est de faire un échange immédiat ou de proposer un avoir valable six mois.",
						options: ['因商品已使用，通常提供立即換新機或六個月有效的商店抵用券', '必須等待原廠維修三個月', '拒絕處理，因為顧客只有電子發票', '直接退還雙倍現金補償'],
						answer: '因商品已使用，通常提供立即換新機或六個月有效的商店抵用券',
						tip: '法國商店常考字彙：un échange（換貨）與 un avoir（抵用券，不是退款 remboursement）。'
					},
					{
						q: '最後雙方達成什麼共識？',
						frKey: "Si vous avez le même modèle en stock, l'échange me convient très bien.",
						options: ['店員確認倉庫還有兩台現貨，顧客同意直接換同款新機', '顧客堅持拿抵用券並離開', '顧客改買另一台更貴的機種', '店員請顧客下週再打電話確認'],
						answer: '店員確認倉庫還有兩台現貨，顧客同意直接換同款新機',
						tip: 'l\'échange me convient très bien（換貨我很可以）+ il nous en reste deux（倉庫還剩兩台）。'
					}
				]
			},
			{
				id: 'l3',
				tag: '題組 3｜長獨白（廣播專題報導）',
				durationNote: '建議作答：10 分鐘（DELF B1 長篇電台題型）',
				title: '法國廣播專題：為什麼越來越多上班族選擇「微旅行」？',
				transcript: "Bienvenue dans notre chronique « Tendances et société ». Aujourd'hui, nous parlons d'un phénomène qui connaît un succès grandissant en France : la micro-aventure.\n\nDe quoi s'agit-il exactement ? Contrairement aux grands voyages à l'autre bout du monde, la micro-aventure consiste à partir seulement deux ou trois jours, à moins de deux heures de chez soi, généralement en train ou à vélo. Dormir dans une cabane en forêt, parcourir une partie de la Loire à vélo ou explorer un village médiéval voisin : l'idée est de se dépayser sans prendre l'avion ni dépenser une fortune.\n\nSelon une étude publiée cet automne par l'Office du tourisme, près de 62 % des jeunes actifs français ont déjà testé ce format depuis deux ans. Trois raisons expliquent cet engouement. Premièrement, le budget : avec l'inflation, partir loin coûte de plus en plus cher. Deuxièmement, l'aspect écologique : de nombreux voyageurs veulent réduire leur impact sur le climat. Enfin, le gain de temps : on n'a pas besoin de poser deux semaines de congés pour vraiment déconnecter du travail.\n\nCependant, les offices de tourisme locaux soulignent un défi important : afin d'éviter la surfréquentation de certains sites naturels le week-end, il est essentiel de mieux répartir les visiteurs tout au long de l'année et de sensibiliser le public au respect de la nature.",
				vocab: [
					{ fr: 'se dépayser', zh: '轉換環境、體驗異地感' },
					{ fr: 'un engouement', zh: '熱潮、熱烈追捧' },
					{ fr: 'poser des congés', zh: '請假／排休假' },
					{ fr: 'la surfréquentation', zh: '遊客過度擁擠' }
				],
				questions: [
					{
						q: '廣播中如何定義「微旅行（micro-aventure）」？',
						frKey: "La micro-aventure consiste à partir deux ou trois jours, à moins de deux heures de chez soi, en train ou à vélo.",
						options: ['搭火車或騎單車，離家兩小時內、為期兩三天的輕旅行', '花費一個月搭飛機環遊世界', '只在自家陽台露營不踏出家門', '專為退休長輩設計的豪華郵輪行程'],
						answer: '搭火車或騎單車，離家兩小時內、為期兩三天的輕旅行',
						tip: '聽定義結構：consiste à partir deux ou trois jours, à moins de deux heures de chez soi。'
					},
					{
						q: '下列哪一項「不是」文中提到法國年輕上班族熱愛微旅行的原因？',
						frKey: "Trois raisons : le budget avec l'inflation, l'aspect écologique, et le gain de temps sans poser deux semaines de congés.",
						options: ['政府發放免費機票補助鼓勵出國', '通膨下比較省預算', '希望降低碳排放、更環保', '不用一次請兩週長假也能真正放鬆'],
						answer: '政府發放免費機票補助鼓勵出國',
						tip: '抓住序數結構：Premièrement（預算）→ Deuxièmement（環保）→ Enfin（省時不必請長假）。'
					},
					{
						q: '地方旅遊局最後用 Cependant 點出哪一項挑戰？',
						frKey: "Afin d'éviter la surfréquentation le week-end, il est essentiel de mieux répartir les visiteurs tout au long de l'année.",
						options: ['避免週末自然景點過度擁擠，需要把人潮分散到全年並推廣生態保護', '微旅行太冷門導致飯店全部倒閉', '火車週末全面停駛', '禁止民眾在森林小木屋過夜'],
						answer: '避免週末自然景點過度擁擠，需要把人潮分散到全年並推廣生態保護',
						tip: '長獨白必考收尾轉折 Cependant：surfréquentation（過度擁擠）→ répartir les visiteurs（分散遊客）。'
					}
				]
			}
		],

		// ---------------- SPEAKING RESCUE KIT (卡住急救包) ----------------
		rescueKit: {
			categories: [
				{
					name: '⏱️ 爭取思考時間（卡住絕對別沉默！）',
					items: [
						{ fr: 'Comment dire...', zh: '怎麼說呢……' },
						{ fr: 'Attendez, je cherche mes mots...', zh: '等一下，我想一下怎麼表達……' },
						{ fr: 'C\'est une bonne question, laissez-moi réfléchir une seconde.', zh: '這是個好問題，讓我想一秒。' },
						{ fr: 'Disons que...', zh: '可以這麼說……' }
					]
				},
				{
					name: '🔄 換句話說／解釋想不起的單字',
					items: [
						{ fr: 'Je veux dire que...', zh: '我的意思是……' },
						{ fr: 'En d\'autres termes...', zh: '換句話說……' },
						{ fr: 'Ce que je veux dire, c\'est que...', zh: '我真正想表達的是……' },
						{ fr: 'Comment appelle-t-on déjà... ? C\'est quelque chose qui sert à...', zh: '那個叫什麼來著？就是用來……的東西。' }
					]
				},
				{
					name: '🧩 延續話題與結尾救急',
					items: [
						{ fr: 'Par exemple, dans mon cas...', zh: '例如以我的情況來說……' },
						{ fr: 'D\'un côté..., mais d\'un autre côté...', zh: '一方面……，但另一方面……' },
						{ fr: 'Pour résumer mon idée...', zh: '總結我的想法……' },
						{ fr: 'Bref, je trouve que c\'est important parce que...', zh: '總之，我覺得這很重要是因為……' }
					]
				}
			],
			drills: [
				{ id: 'rk1', title: '描述你平常的一天', prompt: 'Racontez votre journée habituelle en France (matin, midi, soir).', hint: '卡住時用：D\'habitude... / Disons que... / Ensuite...' },
				{ id: 'rk2', title: '分享一次最近的小困擾', prompt: 'Parlez d\'un petit problème que vous avez eu récemment (bus en retard, colis, administratif).', hint: '卡住時用：Comment dire... / Ce que je veux dire, c\'est que...' },
				{ id: 'rk3', title: '推薦台灣的一道美食給法國朋友', prompt: 'Présentez un plat taïwanais à un ami français qui ne le connaît pas.', hint: '忘記食材單字時用：C\'est quelque chose qui ressemble à... / En d\'autres termes...' },
				{ id: 'rk4', title: '遠距工作 vs 進辦公室', prompt: 'Préférez-vous travailler à la maison ou au bureau ? Expliquez pourquoi.', hint: '卡住時用：D\'un côté..., mais d\'un autre côté... / Par exemple...' },
				{ id: 'rk5', title: '你最喜歡的法國習慣與最不習慣的事', prompt: 'Qu\'aimez-vous le plus en France, et qu\'est-ce qui vous surprend encore ?', hint: '卡住時用：Attendez, je cherche mes mots... / Bref, je trouve que...' },
				{ id: 'rk6', title: '為什麼想考 DELF B1？', prompt: 'Expliquez vos projets après l\'obtention du DELF B1.', hint: '卡住時用：Je veux dire que... / Pour résumer mon idée...' }
			]
		}
	};
})();
