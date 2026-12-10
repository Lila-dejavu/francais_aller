// ===== Extended 6-Line Real-Life Dialogues for All 24 Units =====
// Enriches each unit's dialogue from 2-3 lines to 6 natural French exchanges
(function () {
	'use strict';

	const EXTENDED_DIALOGUES = {
		u01: [
			{ sp: 'Claire', fr: "Tu fais quoi d'habitude le matin ?", zh: '你早上通常做什麼？' },
			{ sp: 'Lin', fr: "D'habitude, je me lève à sept heures et demie et je prends un café.", zh: '通常我七點半起床，然後喝一杯咖啡。' },
			{ sp: 'Claire', fr: "Et tu révises ton français tous les jours ?", zh: '那你每天都複習法文嗎？' },
			{ sp: 'Lin', fr: "Oui, je lis souvent des articles le matin, et parfois j'écoute un podcast dans le métro.", zh: '對，我早上常看文章，有時會在地鐵上聽 Podcast。' },
			{ sp: 'Claire', fr: "C'est super régulier ! Et le week-end ?", zh: '真有規律！那週末呢？' },
			{ sp: 'Lin', fr: "Le week-end, je ne travaille jamais : je vais rarement au bureau, je me repose au parc.", zh: '週末我從不工作，也很少去辦公室，都在公園休息。' }
		],
		u02: [
			{ sp: 'Marc', fr: "Tu as fait quoi hier soir ?", zh: '你昨晚做了什麼？' },
			{ sp: 'Lin', fr: "Je suis allé(e) au cinéma avec une amie, puis nous avons dîné près de la gare.", zh: '我跟朋友去看電影，然後我們在車站附近吃了晚餐。' },
			{ sp: 'Marc', fr: "Super ! Vous avez vu quel film ?", zh: '太棒了！你們看了哪一部片？' },
			{ sp: 'Lin', fr: "On a vu une comédie française. J'ai presque tout compris !", zh: '我們看了一部法國喜劇，我幾乎全部都聽懂了！' },
			{ sp: 'Marc', fr: "Bravo ! Et tu es rentré(e) tard ?", zh: '好厲害！那你很晚回家嗎？' },
			{ sp: 'Lin', fr: "Non, j'ai pris le dernier métro à vingt-trois heures et je me suis couché(e) tout de suite.", zh: '沒有，我搭了晚上十一點的末班地鐵，一回家就睡了。' }
		],
		u03: [
			{ sp: 'Sophie', fr: "Comment était ta vie avant de venir en France ?", zh: '你來法國之前的生活是什麼樣子？' },
			{ sp: 'Lin', fr: "Avant, j'habitais à Taïpei et je travaillais dans un grand bureau.", zh: '以前我住在台北，在一家大辦公室上班。' },
			{ sp: 'Sophie', fr: "Tu aimais bien ton quartier ?", zh: '你喜歡你那時候住的街區嗎？' },
			{ sp: 'Lin', fr: "Oui, il y avait des marchés de nuit partout et les rues étaient toujours animées.", zh: '喜歡啊，到處都有夜市，街道總是熱鬧滾滾。' },
			{ sp: 'Sophie', fr: "Et tu parlais déjà un peu français à l'époque ?", zh: '那時候你就已經會說一點法文了嗎？' },
			{ sp: 'Lin', fr: "Très peu ! Je regardais parfois des films français, mais je ne connaissais que quelques mots.", zh: '非常少！我那時偶爾看法國電影，但只會幾個單字。' }
		],
		u04: [
			{ sp: 'Paul', fr: "Pourquoi tu es arrivé(e) en retard ce matin ?", zh: '你今天早上怎麼遲到了？' },
			{ sp: 'Lin', fr: "Quelle galère ! Il pleuvait très fort quand je suis sorti(e) de chez moi.", zh: '超慘的！我出門的時候正下著大雨。' },
			{ sp: 'Paul', fr: "Et le métro fonctionnait mal ?", zh: '地鐵也出狀況了嗎？' },
			{ sp: 'Lin', fr: "Exactement. J'attendais sur le quai depuis dix minutes quand une panne électrique a bloqué la ligne.", zh: '沒錯，我在月台等了十分鐘時，電力故障把整條線卡住了。' },
			{ sp: 'Paul', fr: "Oh non ! Tu as fait comment finalement ?", zh: '天啊！你最後怎麼辦？' },
			{ sp: 'Lin', fr: "J'ai couru jusqu'à l'arrêt de bus, et heureusement un bus est arrivé juste au bon moment.", zh: '我一路跑到公車站，幸好剛好有一班公車進站。' }
		],
		u05: [
			{ sp: 'Claire', fr: "Quels sont tes projets pour cette année ?", zh: '你今年有什麼計畫？' },
			{ sp: 'Lin', fr: "D'abord, je vais m'inscrire à l'examen du DELF B1 au mois de juin.", zh: '首先，我六月要報名 DELF B1 考試。' },
			{ sp: 'Claire', fr: "Génial ! Tu vas suivre un cours intensif ?", zh: '太棒了！你會上密集班嗎？' },
			{ sp: 'Lin', fr: "Oui, je pratiquerai l'oral chaque semaine et je ferai un examen blanc par mois.", zh: '會的，我每週都會練口說，而且每個月做一次模擬考。' },
			{ sp: 'Claire', fr: "Et une fois que tu auras le diplôme ?", zh: '那拿到證書之後呢？' },
			{ sp: 'Lin', fr: "Je chercherai un poste en entreprise ici, et je fêterai ça avec un voyage dans le Sud !", zh: '我會在這裡找企業工作，然後去南法旅行慶祝一下！' }
		],
		u06: [
			{ sp: 'Agent', fr: "Bonjour, que puis-je faire pour vous ?", zh: '您好，請問有什麼能幫您的？' },
			{ sp: 'Lin', fr: "Bonjour Madame. Je voudrais renouveler ma carte de transport, s'il vous plaît.", zh: '您好，請問我想續辦交通卡。' },
			{ sp: 'Agent', fr: "Bien sûr. Vous avez votre justificatif de domicile ?", zh: '沒問題，您有帶居住證明嗎？' },
			{ sp: 'Lin', fr: "Oui, le voici. Pourriez-vous aussi vérifier si mon tarif réduit est toujours valable ?", zh: '有，在這裡。也請問您能順便幫我確認優惠票價還有效嗎？' },
			{ sp: 'Agent', fr: "Oui, il est valable jusqu'en décembre. Je vous conseille de garder ce reçu.", zh: '可以，有效期限到十二月。建議您保留這張收據。' },
			{ sp: 'Lin', fr: "Merci beaucoup ! À votre place, je ferais aussi une photo du reçu sur mon téléphone.", zh: '非常感謝！我順便也把收據拍照存在手機裡比較保險。' }
		],
		u07: [
			{ sp: 'Marc', fr: "Tu as déjà lu le livre que je t'ai prêté ?", zh: '你已經看過我借你的那本書了嗎？' },
			{ sp: 'Lin', fr: "Oui, je l'ai fini hier soir ! Je vais te le rendre demain.", zh: '看了，我昨晚剛看完！我明天還給你。' },
			{ sp: 'Marc', fr: "Tu en as pensé quoi ? Il t'a plu ?", zh: '你覺得怎麼樣？喜歡嗎？' },
			{ sp: 'Lin', fr: "J'en suis vraiment fan ! J'en ai déjà parlé à Claire.", zh: '我超愛的！我已經跟 Claire 推薦過了。' },
			{ sp: 'Marc', fr: "Au fait, tu vas à la médiathèque cet après-midi ?", zh: '對了，你今天下午會去圖書館嗎？' },
			{ sp: 'Lin', fr: "Oui, j'y vais vers quinze heures. Si tu veux, je lui laisse un message pour qu'elle nous rejoigne.", zh: '會啊，我大約三點過去。如果你要的話，我傳訊給她一起來。' }
		],
		u08: [
			{ sp: 'Sophie', fr: "Tu connais un bon restaurant dans le quartier ?", zh: '你認識這附近不錯的餐廳嗎？' },
			{ sp: 'Lin', fr: "Oui ! Il y a un petit bistrot qui se trouve juste derrière la mairie.", zh: '有啊！市政廳正後方有一家小酒館。' },
			{ sp: 'Sophie', fr: "C'est l'endroit où tu as fêté ton anniversaire ?", zh: '就是你慶祝生日的那個地方嗎？' },
			{ sp: 'Lin', fr: "Exactement ! Le plat que je préfère là-bas, c'est leur tarte aux légumes.", zh: '沒錯！我最喜歡他們那裡的一道菜是蔬菜鹹派。' },
			{ sp: 'Sophie', fr: "Ça donne envie ! Et les prix sont corrects ?", zh: '聽起來好誘人！價位合理嗎？' },
			{ sp: 'Lin', fr: "Oui, c'est un restaurant dont tout le monde apprécie l'accueil et les prix raisonnables.", zh: '很合理，那是一家大家都稱讚服務親切又平價的餐廳。' }
		],
		u09: [
			{ sp: 'Paul', fr: "Pourquoi tu rentres toujours à pied maintenant ?", zh: '你現在怎麼總是走路回家？' },
			{ sp: 'Lin', fr: "Parce que le bus est souvent bloqué à cause des travaux dans le centre.", zh: '因為市中心施工，公車常常塞車。' },
			{ sp: 'Paul', fr: "Ah oui, c'est vrai que ça prend du temps.", zh: '對喔，真的會拖很久。' },
			{ sp: 'Lin', fr: "Par conséquent, je gagne quinze minutes à pied, et en plus je fais du sport !", zh: '因此走路反而省十五分鐘，順便還能運動！' },
			{ sp: 'Paul', fr: "Et tu as acheté de bonnes chaussures pour marcher ?", zh: '那你有買好走的鞋子嗎？' },
			{ sp: 'Lin', fr: "Oui, j'ai pris des baskets confortables afin de ne pas avoir mal aux pieds, grâce aux conseils d'un collègue.", zh: '有，多虧同事的建議，我買了一雙舒適球鞋，這樣腳才不會痛。' }
		],
		u10: [
			{ sp: 'Claire', fr: "Tu aimes bien habiter dans une grande ville ?", zh: '你喜歡住在大城市嗎？' },
			{ sp: 'Lin', fr: "Oui, il y a beaucoup d'activités culturelles ; cependant, la vie coûte très cher.", zh: '喜歡，文化活動很多；然而生活開銷非常高。' },
			{ sp: 'Claire', fr: "Et le bruit ne te dérange pas ?", zh: '噪音不會困擾你嗎？' },
			{ sp: 'Lin', fr: "Au début si, pourtant je me suis vite habitué(e) à mon quartier.", zh: '一開始會，但我很快還是適應了這個街區。' },
			{ sp: 'Claire', fr: "Tu penses déménager à la campagne un jour ?", zh: '你以後會想搬去鄉下嗎？' },
			{ sp: 'Lin', fr: "Malgré le calme de la campagne, je préfère rester près d'une gare pour le travail.", zh: '儘管鄉下很安靜，為了工作我還是傾向住在車站附近。' }
		],
		u11: [
			{ sp: 'Marc', fr: "Tu hésites encore entre le vélo électrique et le scooter ?", zh: '你還在猶豫要買電動單車還是機車嗎？' },
			{ sp: 'Lin', fr: "Oui ! Le scooter est plus rapide, mais le vélo électrique est beaucoup moins polluant.", zh: '對！機車比較快，但電動單車環保多了。' },
			{ sp: 'Marc', fr: "Et au niveau du budget, lequel est le meilleur choix ?", zh: '那以預算來說，哪一個選擇比較好？' },
			{ sp: 'Lin', fr: "À long terme, le vélo coûte moins cher parce qu'il n'y a pas d'essence à payer.", zh: '長期來看單車更省錢，因為不需要付油錢。' },
			{ sp: 'Marc', fr: "En plus, la mairie propose une aide financière cette année !", zh: '而且市政府今年還有提供購車補助！' },
			{ sp: 'Lin', fr: "C'est décidé alors : le vélo est aussi pratique que le métro, et bien meilleur pour la santé.", zh: '那就決定了：單車跟地鐵一樣方便，對健康好得多。' }
		],
		u12: [
			{ sp: 'Sophie', fr: "Qu'est-ce que tu ferais si tu avais une semaine de vacances imprévue ?", zh: '如果你突然多出一週假期，你會做什麼？' },
			{ sp: 'Lin', fr: "Si j'avais une semaine libre, je partirais tout de suite en train dans les Alpes.", zh: '如果我有一週空檔，我會立刻搭火車去阿爾卑斯山。' },
			{ sp: 'Sophie', fr: "Bonne idée ! Et s'il faisait mauvais temps là-bas ?", zh: '好主意！那如果那邊天氣不好呢？' },
			{ sp: 'Lin', fr: "S'il pleuvait, je resterais dans un chalet à lire et à goûter les spécialités locales.", zh: '如果下雨，我就待在木屋裡看書、品嚐當地美食。' },
			{ sp: 'Sophie', fr: "Et si ton chef t'appelait pour le travail ?", zh: '那如果你主管打來談公事呢？' },
			{ sp: 'Lin', fr: "Si je pars en vacances, je couperai mon téléphone professionnel pour vraiment déconnecter !", zh: '如果我真的去度假，我會關掉公務手機徹底放鬆！' }
		],
		u13: [
			{ sp: 'Paul', fr: "À ton avis, faut-il interdire les voitures au centre-ville ?", zh: '依你之見，應該禁止汽車進入市中心嗎？' },
			{ sp: 'Lin', fr: "Personnellement, je pense que c'est une bonne idée, à condition d'améliorer les bus.", zh: '就我個人而言，我覺得這是個好主意，前提是公車要更完善。' },
			{ sp: 'Paul', fr: "Je ne suis pas tout à fait d'accord : certains commerçants risquent de perdre des clients.", zh: '我不太同意：有些商家可能會流失顧客。' },
			{ sp: 'Lin', fr: "Je comprends ton point de vue, mais plusieurs villes prouvent que les rues piétonnes attirent plus de familles.", zh: '我理解你的看法，但好幾個城市證明行人徒步區反而吸引更多家庭。' },
			{ sp: 'Paul', fr: "C'est vrai que c'est plus agréable de se promener sans bruit.", zh: '沒有噪音確實逛起來比較舒服。' },
			{ sp: 'Lin', fr: "Exactement ! Selon moi, il faut tester le projet le week-end avant de décider.", zh: '沒錯！我覺得可以先在週末試辦，再做最終決定。' }
		],
		u14: [
			{ sp: 'Claire', fr: "Tu sembles un peu stressé(e) pour ton rendez-vous à la préfecture.", zh: '你看起來對去省政府辦事有點緊張。' },
			{ sp: 'Lin', fr: "Oui, il faut que j'apporte tous mes justificatifs sans rien oublier.", zh: '對啊，我必須帶齊所有證明文件，一樣都不能漏。' },
			{ sp: 'Claire', fr: "Je suis contente que tu aies préparé ton dossier à l'avance.", zh: '我很開心你提前就把資料整理好了。' },
			{ sp: 'Lin', fr: "J'espère juste que l'agent soit patient si je dois reformuler une phrase.", zh: '我只希望如果我需要換句話說時，承辦人員能有耐心。' },
			{ sp: 'Claire', fr: "Ne t'inquiète pas, il vaut mieux que tu arrives quinze minutes avant l'heure.", zh: '別擔心，你最好提前十五分鐘到。' },
			{ sp: 'Lin', fr: "Tu as raison ! Je veux que tout se passe bien du premier coup.", zh: '你說得對！我希望第一次就能順順利利辦好。' }
		],
		u15: [
			{ sp: 'Marc', fr: "Tu crois que la réunion de demain va être annulée ?", zh: '你覺得明天的會議會取消嗎？' },
			{ sp: 'Lin', fr: "Je ne pense pas qu'elle soit annulée, mais elle risque d'être reportée à jeudi.", zh: '我不覺得會取消，但可能會延到週四。' },
			{ sp: 'Marc', fr: "Dommage, j'avais déjà préparé toute ma présentation.", zh: '可惜，我已經把整份簡報都準備好了。' },
			{ sp: 'Lin', fr: "Bien que ce changement soit agaçant, ça nous laisse du temps pour vérifier les chiffres.", zh: '雖然臨時改期很煩，但這讓我們有時間再核對一次數字。' },
			{ sp: 'Marc', fr: "C'est vrai. Je doute que tout le monde ait fini son rapport aujourd'hui.", zh: '也是，我懷疑今天大家是不是都寫完報告了。' },
			{ sp: 'Lin', fr: "Finissons nos diapositives avant qu'il ne soit trop tard, comme ça on sera tranquilles.", zh: '趁現在還不算太晚先把投影片完成吧，這樣我們就安心了。' }
		],
		u16: [
			{ sp: 'Sophie', fr: "Tu as eu des nouvelles du propriétaire au sujet de l'appartement ?", zh: '房東那邊有關於公寓的新消息嗎？' },
			{ sp: 'Lin', fr: "Oui, il m'a dit que le plombier viendrait vendredi matin.", zh: '有，他跟我說水電師傅週五早上會來。' },
			{ sp: 'Sophie', fr: "Et il t'a demandé si tu pouvais être là ?", zh: '那他有問你那天能不能在家嗎？' },
			{ sp: 'Lin', fr: "Oui, il m'a demandé de lui confirmer mon horaire avant ce soir.", zh: '有，他請我今晚之前跟他確認時間。' },
			{ sp: 'Sophie', fr: "Il a précisé combien de temps dureraient les travaux ?", zh: '他有說明施工會花多久嗎？' },
			{ sp: 'Lin', fr: "Il m'a assuré que ce ne serait pas long, environ une heure maximum.", zh: '他向我保證不會很久，最多大概一小時。' }
		],
		u17: [
			{ sp: 'Paul', fr: "Tu as vu l'affiche dans l'entrée de l'immeuble ?", zh: '你看到大樓門口的公告了嗎？' },
			{ sp: 'Lin', fr: "Oui ! L'ascenseur va être réparé mardi prochain toute la matinée.", zh: '看到了！電梯下週二整個早上要維修。' },
			{ sp: 'Paul', fr: "Et la rue devant chez nous aussi est en travaux ?", zh: '那我們家門口的馬路也在施工嗎？' },
			{ sp: 'Lin', fr: "Oui, une nouvelle piste cyclable est aménagée par la mairie ce mois-ci.", zh: '對，市政府這個月正在規劃一條新的腳踏車道。' },
			{ sp: 'Paul', fr: "Les habitants ont été informés par courrier ?", zh: '住戶有收到信件通知嗎？' },
			{ sp: 'Lin', fr: "Oui, un calendrier détaillé a été distribué dans toutes les boîtes aux lettres hier.", zh: '有，昨天每戶信箱都發了一份詳細的時程表。' }
		],
		u18: [
			{ sp: 'Claire', fr: "On pourrait organiser la fête d'équipe vendredi à vingt-et-une heures ?", zh: '我們週五晚上九點辦團隊聚餐好嗎？' },
			{ sp: 'Lin', fr: "C'est une très bonne idée, cependant vingt-et-une heures c'est un peu tard pour ceux qui habitent loin.", zh: '這主意很棒，不過對住得遠的人來說九點有點太晚了。' },
			{ sp: 'Claire', fr: "Ah oui, je n'y avais pas pensé. Tu proposes quoi alors ?", zh: '對喔，我沒想到這點。那你建議怎麼安排？' },
			{ sp: 'Lin', fr: "Et si on se retrouvait plutôt à dix-huit heures trente près de la gare ?", zh: '不如我們六點半在車站附近集合怎麼樣？' },
			{ sp: 'Claire', fr: "Ça me paraît être un bon compromis ! Mais certains finissent à dix-neuf heures.", zh: '聽起來是不錯的折衷方案！但有些人七點才下班。' },
			{ sp: 'Lin', fr: "Pas de souci, ils pourront nous rejoindre un peu plus tard : on réservera une grande table.", zh: '沒問題，他們可以晚點再加入，我們先訂一張大桌。' }
		],
		u19: [
			{ sp: 'Marc', fr: "Alors, comment se passe le travail hybride dans ta boîte ?", zh: '你們公司的混合辦公進行得如何？' },
			{ sp: 'Lin', fr: "Franchement, j'adore ! Deux jours de télétravail par semaine me font gagner quatre heures de trajet.", zh: '老實說我超喜歡！每週兩天居家辦公幫我省下四小時通勤。' },
			{ sp: 'Marc', fr: "Et tu ne te sens pas trop isolé(e) à la maison ?", zh: '你在家不會覺得太孤立嗎？' },
			{ sp: 'Lin', fr: "Pas du tout, parce que les trois jours au bureau suffisent pour garder un bon esprit d'équipe.", zh: '完全不會，因為進辦公室那三天足夠維繫團隊默契。' },
			{ sp: 'Marc', fr: "Le seul défaut, c'est qu'on a parfois du mal à couper l'ordinateur le soir.", zh: '唯一的缺點是晚上有時很難真正關電腦下班。' },
			{ sp: 'Lin', fr: "C'est vrai, il faut fixer des horaires clairs pour protéger l'équilibre vie pro / vie perso.", zh: '沒錯，還是要訂清楚工時界線，才能兼顧工作與生活平衡。' }
		],
		u20: [
			{ sp: 'Sophie', fr: "Tu fais quoi au quotidien pour réduire tes déchets ?", zh: '你平常都做些什麼來減少垃圾？' },
			{ sp: 'Lin', fr: "J'apporte toujours mes sacs en tissu au marché et j'achète des produits en vrac.", zh: '我去市場一定自備布袋，而且會買無包裝散裝食材。' },
			{ sp: 'Sophie', fr: "Et pour les vêtements ou l'électronique ?", zh: '那衣服跟電子產品呢？' },
			{ sp: 'Lin', fr: "J'achète de plus en plus de seconde main : c'est à la fois économique et écologique.", zh: '我越來越常買二手品，既省錢又環保。' },
			{ sp: 'Sophie', fr: "Tu penses que les gestes individuels suffisent vraiment ?", zh: '你覺得個人行動真的夠嗎？' },
			{ sp: 'Lin', fr: "C'est indispensable, mais il faut aussi que les entreprises et l'État prennent des mesures fortes.", zh: '個人行動不可少，但企業和政府也必須採取強有力的政策。' }
		],
		u21: [
			{ sp: 'Paul', fr: "Tu as vu combien d'heures tu passes sur ton téléphone par jour ?", zh: '你有看過自己每天滑手機幾小時嗎？' },
			{ sp: 'Lin', fr: "Oui, presque trois heures ! Ça m'a vraiment fait réfléchir.", zh: '有，快三小時！這真的讓我反省了一下。' },
			{ sp: 'Paul', fr: "Pourtant, le smartphone est super utile pour apprendre le français ou trouver un itinéraire.", zh: '不過手機拿來學法文或查路線真的很方便啊。' },
			{ sp: 'Lin', fr: "Bien sûr, le problème ce n'est pas l'outil, c'est le temps perdu à faire défiler les réseaux sociaux.", zh: '當然，問題不在工具本身，而是浪費在滑社群媒體的時間。' },
			{ sp: 'Paul', fr: "Tu as trouvé une astuce pour limiter ton temps d'écran ?", zh: '你有找到減少螢幕時間的妙招嗎？' },
			{ sp: 'Lin', fr: "Oui, je coupe les notifications après vingt-et-une heures et je laisse mon téléphone hors de la chambre.", zh: '有，我晚上九點後就關通知，而且不把手機帶進臥室。' }
		],
		u22: [
			{ sp: 'Claire', fr: "Tu as l'air en pleine forme en ce moment ! Quel est ton secret ?", zh: '你最近氣色超好！有什麼秘訣嗎？' },
			{ sp: 'Lin', fr: "J'ai repris la natation deux fois par semaine et je cuisine plus équilibré.", zh: '我恢復每週游泳兩次，而且自己煮比較均衡的三餐。' },
			{ sp: 'Claire', fr: "C'est pas trop difficile de trouver le temps après le travail ?", zh: '下班後找時間不會很難嗎？' },
			{ sp: 'Lin', fr: "Au début si, mais finalement le sport me donne plus d'énergie et réduit mon stress.", zh: '一開始會，但後來發現運動反而讓我更有精神、壓力變小。' },
			{ sp: 'Claire', fr: "Et côté sommeil, tu dors mieux aussi ?", zh: '那睡眠方面也有睡得更好嗎？' },
			{ sp: 'Lin', fr: "Carrément ! Je mange plus léger le soir et je dors enfin huit heures par nuit.", zh: '超級有感！我晚餐吃清淡一點，現在終於能睡滿八小時。' }
		],
		u23: [
			{ sp: 'Marc', fr: "Qu'est-ce qui t'a le plus surpris(e) en arrivant en France ?", zh: '你剛到法國時最讓你驚訝的是什麼？' },
			{ sp: 'Lin', fr: "D'abord le fait que les magasins ferment le dimanche, et puis l'importance de dire « Bonjour » partout !", zh: '首先是商店週日不開門，再來是到哪裡都要先說 Bonjour！' },
			{ sp: 'Marc', fr: "Haha, c'est vrai qu'ici, sans « Bonjour », on passe vite pour quelqu'un d'impoli.", zh: '哈哈，在這裡不先打招呼真的很容易被當成沒禮貌。' },
			{ sp: 'Lin', fr: "Au début ça m'a déstabilisé(e), mais maintenant j'adore cette convivialité dans les boulangeries.", zh: '一開始有點不習慣，但現在我超喜歡麵包店裡這種親切感。' },
			{ sp: 'Marc', fr: "Et quel coin de France aimerais-tu visiter prochainement ?", zh: '那接下來你還想去法國哪個地方玩？' },
			{ sp: 'Lin', fr: "J'aimerais beaucoup découvrir l'Alsace en hiver et goûter les spécialités des marchés de Noël.", zh: '我好想冬天去阿爾薩斯，逛逛聖誕市集品嚐當地美食。' }
		],
		u24: [
			{ sp: 'Examinatrice', fr: "Bonjour ! Nous allons commencer l'entretien. Vous êtes prêt(e) ?", zh: '您好！我們要開始面試了，您準備好了嗎？' },
			{ sp: 'Lin', fr: "Bonjour Madame. Oui, je suis prêt(e), même si je suis un peu ému(e) !", zh: '您好，我準備好了，雖然有點小緊張！' },
			{ sp: 'Examinatrice', fr: "C'est tout à fait normal. Pourquoi souhaitez-vous obtenir le DELF B1 aujourd'hui ?", zh: '這很正常。您今天為什麼想考取 DELF B1 呢？' },
			{ sp: 'Lin', fr: "Tout d'abord pour gagner en autonomie dans ma vie quotidienne, et aussi pour évoluer professionnellement.", zh: '首先為了在日常生活更獨立，也希望能推進職涯發展。' },
			{ sp: 'Examinatrice', fr: "Et si vous bloquez sur un mot pendant l'épreuve, comment réagirez-vous ?", zh: '那如果考試中突然忘記一個單字，您會怎麼處理？' },
			{ sp: 'Lin', fr: "Je ne paniquerai pas : j'utiliserai des expressions comme « en d'autres termes » pour reformuler mon idée !", zh: '我不會慌張，我會用「換句話說」這類表達來重新詮釋我的想法！' }
		]
	};

	const allUnits = [
		...(window.CURRICULUM_PART1 || []),
		...(window.CURRICULUM_PART2 || [])
	];
	allUnits.forEach(u => {
		if (u && u.lesson && EXTENDED_DIALOGUES[u.id]) {
			u.lesson.dialogue = EXTENDED_DIALOGUES[u.id];
		}
	});
})();
