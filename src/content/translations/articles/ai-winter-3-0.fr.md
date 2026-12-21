---
title: "L'hiver de l'IA 3.0 : causes, probabilité, proximité et impact"
excerpt: "L'informatique a déjà connu deux hivers de l'IA. Un troisième est-il en route ? À mon avis, la réponse est « très possiblement », mais pas pour la raison que la plupart des gens imaginent. L'hiver 3.0 viendra plus probablement de la sécurité ou de la géopolitique que de la déception."
source: "2fb258959c5ebafc"
---

**En bref :** Après les hivers de l'IA d'environ 1974–1980 et 1987–1993, on se demande si un troisième approche. Je vois trois voies. La voie économique (un écart de près de 1 000 milliards de dollars entre les investissements dans l'IA et les revenus de l'IA) débouchera probablement sur une correction, mais rarement sur un véritable hiver. La voie de la sécurité est nouvelle : l'IA trouve et exploite désormais seule des vulnérabilités, ce qui a provoqué une vague de compromissions fin 2026, et les dirigeants de Microsoft, d'Anthropic et d'OpenAI réclament eux-mêmes des limites légales. La voie géopolitique découle de la course entre les États-Unis et la Chine, avec les contrôles à l'exportation sur Nvidia et ASML et la tension croissante autour de Taïwan. Mon estimation : 30 à 40 % de probabilité d'un hiver de l'IA 3.0 d'ici cinq ans, avec 2027–2029 comme fenêtre critique.

_Transparence : je suis consultant ServiceNow indépendant. Il s'agit d'une analyse exploratoire fondée sur des sources publiques jusqu'à décembre 2026, et non d'un modèle de prévision. Les probabilités sont mes propres estimations subjectives, destinées à servir de point de départ à la discussion._

## 1. Qu'est-ce qu'un hiver de l'IA ?

Un hiver de l'IA est une période durant laquelle les attentes, le financement et l'intérêt pour l'intelligence artificielle chutent brutalement après que des promesses ne se sont pas réalisées. L'informatique en a connu deux. Depuis le lancement de ChatGPT fin 2022, l'IA bénéficie d'une vague d'investissements sans précédent. La question qui s'impose est donc : un hiver 3.0 va-t-il suivre, et si oui, quand et avec quelles conséquences ?

## 2. Ce que nous apprennent les hivers 1.0 et 2.0

Les deux hivers précédents ont suivi le même schéma : une percée technique, des promesses gonflées, une collision avec des limites concrètes, puis l'argent et la réputation qui s'évaporent presque du jour au lendemain.

| | Hiver 1.0 (v. 1974–1980) | Hiver 2.0 (v. 1987–1993) |
|---|---|---|
| Engouement | IA symbolique, traduction automatique, perceptrons, « solveurs de problèmes généraux » | Systèmes experts, machines Lisp, projet japonais de cinquième génération |
| Déclencheur | Rapport ALPAC (1966), rapport Lighthill (1973), critique des perceptrons par Minsky et Papert (1969) | Effondrement du marché des machines Lisp (1987), PC moins chers, désengagement de la DARPA |
| Limite technique | Explosion combinatoire, puissance de calcul et mémoire insuffisantes | Bases de règles fragiles et coûteuses à maintenir, goulot d'étranglement de l'acquisition des connaissances |
| Conséquences | Coupes budgétaires, fermeture de groupes de recherche en IA | Des centaines d'entreprises d'IA en faillite ; « IA » devient une étiquette entachée |
| Ce qui est resté | Algorithmes de recherche, programmation logique, Prolog | Moteurs de règles, systèmes de décision, data mining, base du machine learning |

Deux leçons comptent aujourd'hui. Premièrement, la technologie n'a jamais disparu. Elle a simplement continué sous un autre nom, comme « aide à la décision » ou « machine learning ». Deuxièmement, les hivers n'étaient pas dus à la seule technologie, mais à l'écart entre ce qui avait été promis et ce qui a été livré, aggravé par des financeurs qui ont tous changé de cap en même temps.

## 3. Première voie : l'argent

Le cœur économique du risque est simple : les investissements devancent largement les rendements.

- **Un écart de 1 000 milliards de dollars.** Une analyse de Stanford (Bernstein & Cummings, septembre 2026) calcule un écart de près de 1 000 milliards de dollars entre les dépenses des hyperscalers et leurs revenus liés à l'IA depuis 2024. Pour le combler, les revenus de l'IA devraient être multipliés par trois ou quatre, l'an prochain et chaque année suivante ([Axios, 30 sept. 2026](https://www.axios.com/2026/09/30/ai-profits-spending-hyperscalers)).
- **Des actifs qui vieillissent vite.** Une grande partie de l'argent va dans des puces dont la durée de vie économique est d'environ cinq ans. Contrairement à la fibre de l'époque de la bulle internet, cette infrastructure ne reste pas utile pendant des décennies.
- **Peu de retour au sein des organisations.** Le rapport _The GenAI Divide_ du MIT (2025) a constaté qu'environ 95 % des projets pilotes d'IA générative n'avaient aucun effet mesurable sur le compte de résultat, principalement à cause d'une mauvaise intégration dans les processus de travail, et non de la qualité des modèles ([Fortune](https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/)). Ce chiffre a été critiqué comme trop grossier ([HPCwire](https://www.hpcwire.com/bigdatawire/2025/09/04/mit-report-flags-95-genai-failure-rate-but-critics-say-it-oversimplifies/)), mais la tendance est reconnaissable.
- **Le cycle de l'engouement.** Gartner a placé l'IA générative dans le « creux de la désillusion » en 2025, tout en prévoyant que les dépenses continueront d'augmenter au moins jusqu'en 2028 ([TechRepublic](https://www.techrepublic.com/article/news-gartner-ai-predictions-2028/)).
- **Limites physiques.** La consommation électrique des centres de données a augmenté de 17 % en 2025, contre 3 % pour la demande totale. Turbines, transformateurs, puces et raccordements au réseau sont des goulots d'étranglement ([AIE, avr. 2026](https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions)).

Ajoutez les rendements décroissants du simple passage à l'échelle et la hausse des taux d'intérêt, et vous obtenez le même mélange que lors des hivers précédents : une limite technique qui coïncide avec une limite financière. J'ai déjà écrit sur [les raisons pour lesquelles les plateformes d'IA d'entreprise coûtent si cher et livrent si peu](https://javc.nl/why-enterprise-ai-platforms-cost-so-much-and-deliver-so-little/) ; c'est la même histoire, à l'échelle du marché.

## 4. Deuxième voie : l'IA comme arme

Depuis l'automne 2026, une deuxième voie est apparue. Non pas parce que l'IA peut trop peu, mais parce qu'elle peut trop.

- **La première attaque autonome.** Le Threat Intelligence Group de Google a signalé en novembre 2026 la première attaque observée dans laquelle un système d'IA a trouvé et exploité des vulnérabilités sans aide humaine. Il comparait le code avant et après les correctifs de sécurité et écrivait ses propres exploits ([CSO Online](https://www.csoonline.com/article/4249595/google-spots-the-first-hacker-ai-system-that-finds-and-exploits-flaws-autonomously.html), [Business Standard](https://www.business-standard.com/technology/artificial-intelligence/google-flags-first-autonomous-ai-cyberattack-warns-of-growing-threats-126111700791_1.html)).
- **Plus rapide que les humains.** Selon le FBI, le framework d'IA ARTEX amène les attaquants du premier contact aux droits d'administrateur en moins de trois heures. Dans un cas, un attaquant a donné 166 courtes instructions, après quoi des agents d'IA ont exécuté plus de 120 000 actions ([The Next Web](https://thenextweb.com/news/cyberattacks-worldwide-december-2026-artex)).
- **Une vague de compromissions.** Après un correctif Microsoft IIS le 8 décembre, plus de 3 000 organisations ont été touchées en quelques jours, dont le département américain de la Justice, la NASA et le département de l'Énergie ([BleepingComputer, 16 déc. 2026](https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/)). Toutes les compromissions ne sont pas démontrablement pilotées par l'IA ; certaines relèvent du simple ransomware.

Ce qui me frappe le plus : pour la première fois, ce sont les concepteurs de l'IA eux-mêmes qui demandent de freiner. Lors des hivers 1.0 et 2.0, le retrait venait de l'extérieur.

| Date | Qui | Quoi |
|---|---|---|
| 9 déc. 2026 | Brad Smith, Microsoft | L'IA « échappe à notre contrôle » ; appelle à une loi fédérale, à des limites légales sur les capacités les plus dangereuses et à une évaluation des modèles par les autorités ([Al Jazeera](https://www.aljazeera.com/economy/2026/12/9/ai-is-slipping-beyond-our-control-top-microsoft-executive-warns)) |
| 7 déc. 2026 | Dario Amodei, Anthropic | Soutient une pause mondiale contraignante, mais seulement si la Chine y participe ([Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/anthropic-ceo-sends-blunt-warning-120712686.html)) |
| 1er déc. 2026 | Dario Amodei, Anthropic | Retarde d'au moins six semaines le préentraînement du prochain modèle ([Insurance Journal](https://www.insurancejournal.com/news/national/2026/12/01/893999.htm)) |
| 1er déc. 2026 | Sam Altman et Greg Brockman, OpenAI | Plaident pour des limites au niveau de capacité que la superintelligence peut atteindre ([Insurance Journal](https://www.insurancejournal.com/news/national/2026/12/01/893999.htm)) |

Aucun d'eux ne propose d'arrêter l'IA. Mais cela ouvre un nouveau type d'hiver : un **hiver de la sécurité**, dans lequel la réglementation, la responsabilité et les assureurs ralentissent le développement alors que la technologie reste puissante. Et une compromission majeure renchérit le coût de l'IA et réduit la confiance des investisseurs précisément au moment où l'écart financier doit se combler. Les deux voies se renforcent mutuellement.

## 5. Troisième voie : la course géopolitique

L'IA est devenue un instrument stratégique de puissance. La course entre les États-Unis et la Chine rend possible une rupture brutale, imposée politiquement.

- **Contrôles à l'exportation.** Les machines EUV d'ASML sont tenues à l'écart de la Chine depuis des années. Le budget de défense américain pour 2027 comprend une interdiction d'au moins 18 mois d'exporter vers la Chine les puces Blackwell de Nvidia et pousse les alliés à durcir les contrôles sur les équipements de fabrication de puces, ce à quoi ASML et le gouvernement néerlandais s'opposent ([TrendForce, 10 déc. 2026](https://www.trendforce.com/news/2026/12/10/news-u-s-ndaa-heads-for-house-vote-eyes-18-month-blackwell-ban-on-china-and-tighter-curbs-on-asml/)).
- **La Chine construit sa propre chaîne.** SMIC fabrique des puces de 7 nm sans EUV, à un coût bien plus élevé et avec un rendement moindre. La capacité chinoise totale est estimée à seulement 1–2 % de celle de la chaîne dirigée par les États-Unis ([AEI, avr. 2026](https://www.aei.org/research-products/report/the-lithography-loophole-how-china-is-printing-its-way-to-chip-self-sufficiency/)).
- **Copie de modèles.** En avril 2026, la Maison-Blanche a accusé principalement des acteurs chinois de distillation « à l'échelle industrielle » de modèles américains au moyen de millions de requêtes d'API ([Axios, 23 avr. 2026](https://www.axios.com/2026/04/23/us-china-ai-theft-distillation)).
- **Taïwan.** TSMC fabrique plus de 90 % des puces les plus avancées au monde. Les vols militaires chinois autour de Taïwan sont passés de 380 en 2020 à 5 709 en 2025, et les exercices simulent de plus en plus un blocus ([Civic Intelligence](https://civicintelligence.news/world/china-taiwan-incursions-15-fold)). Un blocus stopperait tout le développement de l'IA occidentale, quels que soient la demande ou l'argent.
- **Russie.** L'UE signale que la Russie utilise l'IA générative pour produire de la désinformation à bas coût et à grande échelle ([EEAS, juin 2026](https://www.eeas.europa.eu/sites/default/files/2026/documents/EEAS-CCD-Report.pdf)).

On compare souvent cela à la course aux armements nucléaires. C'est en partie vrai, mais les différences comptent :

| | Course aux armements nucléaires (1945–1991) | Course à l'IA (2022–aujourd'hui) |
|---|---|---|
| Ressource rare | Uranium enrichi, plutonium | Puces avancées et machines de lithographie |
| Contrôle | Traité de non-prolifération, inspections de l'AIEA | Contrôles unilatéraux à l'exportation ; ni traité, ni inspections |
| Qui développe | Les États | Principalement des entreprises privées, avec le soutien des États |
| Usage | Dissuasion ; non utilisées après 1945 | Utilisée quotidiennement, y compris offensivement dans le cyberespace |
| Copie | Nécessitait de l'espionnage | Distillation et fuites de poids |

La course joue dans les deux sens. Elle rend un hiver économique moins probable, car les États continuent d'investir pour ne pas prendre de retard. Mais elle ajoute une nouvelle voie : un conflit autour de Taïwan ou une guerre commerciale qui s'envenime peut couper l'accès aux puces en quelques semaines. Ce serait un **hiver géopolitique**, imposé de l'extérieur.

## 6. Quelle probabilité ?

J'estime la probabilité d'une **correction financière** dans l'IA d'ici cinq ans comme élevée, d'environ 75 %. La probabilité d'un véritable **hiver de l'IA 3.0**, je la situe à 30–40 %. Un hiver économique classique est la voie la moins probable, car l'IA générative est largement utilisée et payée : Anthropic à elle seule a annoncé un revenu annualisé de plus de 65 milliards de dollars au deuxième trimestre 2026 ([Axios](https://www.axios.com/2026/09/30/ai-profits-spending-hyperscalers)). Un hiver de la sécurité ou géopolitique n'a pas un tel tampon. Là, c'est la puissance et la valeur stratégique de la technologie qui en sont la cause.

| Scénario | Ce qui se passe | Mon estimation (2027–2031) |
|---|---|---|
| A. Atterrissage en douceur | Les capex se stabilisent, les revenus continuent de croître, la sécurité suit | 20–25 % |
| B. « Automne froid » | Correction boursière de 30–50 %, consolidation, budgets gelés ; l'usage continue de croître | 35–40 % |
| C. Hiver économique | Les capitaux se retirent, les start-ups d'IA font faillite, « IA » devient une étiquette entachée | 5–10 % |
| D. Hiver de la sécurité | Après de grandes compromissions pilotées par l'IA, les gouvernements et les assureurs restreignent l'IA : licences, pauses d'entraînement, responsabilité | 15–20 % |
| E. Hiver géopolitique | Un conflit à Taïwan ou une guerre commerciale coupe l'accès aux puces avancées | 10–15 % |
| F. Percée | L'IA agentique apporte des rendements étendus, la défense l'emporte, les grandes puissances s'accordent | moins de 5 % |

Ces chiffres sont subjectifs. Ils reposent sur l'ampleur de l'écart financier, la part des usages de l'IA à rendement mesurable, et l'histoire : les vagues d'investissement technologique (chemins de fer, bulle internet, télécoms) se sont presque toujours terminées par une correction, tandis que la technologie elle-même demeurait.

## 7. À quelle distance sommes-nous ?

La fenêtre la plus critique est **2027–2029**. C'est le moment où trois horloges arrivent à échéance : la première génération de puces d'IA de 2023–2024 doit être remplacée, la dette des centres de données doit être refinancée, et les organisations doivent démontrer des rendements après trois à quatre ans d'expérimentation. Les hivers précédents ont commencé six à dix ans après le début de l'engouement ; en comptant à partir de 2022, cela donne 2028–2032.

La voie de la sécurité est plus proche. Trente États américains ont adopté 115 lois sur l'IA entre janvier et octobre 2026 ([Al Jazeera](https://www.aljazeera.com/economy/2026/12/9/ai-is-slipping-beyond-our-control-top-microsoft-executive-warns)). Les premières pauses d'entraînement ou licences légales sont envisageables dès 2027. La voie géopolitique est la moins prévisible : elle peut sommeiller des années, puis frapper en quelques semaines.

Voici les indicateurs que je surveillerais :

| Indicateur | Signal de refroidissement | Situation en décembre 2026 |
|---|---|---|
| Capex des hyperscalers | Première baisse ou pause explicite | Vert : toujours en hausse |
| Revenus de l'IA vs capex | L'écart continue de se creuser | Orange : écart d'environ 1 000 milliards de dollars |
| Adoption en entreprise | Projets arrêtés après la phase pilote | Orange : ~95 % des pilotes sans effet sur le compte de résultat (2025) |
| Attaques pilotées par l'IA | Le délai entre correctif et exploit tombe à quelques heures | Rouge : première attaque autonome, exploitation massive dans les jours suivant un correctif |
| Concepteurs d'IA | Les développeurs retardent l'entraînement ou appellent à des pauses | Rouge : Anthropic retarde l'entraînement ; Microsoft, Anthropic et OpenAI demandent des limites |
| Législation et assureurs | Licences, pauses d'entraînement, exclusions dans les polices cyber | Orange : beaucoup de lois d'État, pas encore de loi fédérale américaine |
| Contrôles à l'exportation | Périmètre élargi, contre-mesures chinoises | Orange : interdiction de 18 mois sur Blackwell |
| Taïwan | Exercices de blocus, actions des garde-côtes | Orange : 5 709 vols militaires en 2025 |

Si trois indicateurs économiques ou plus passent au rouge en même temps, le scénario B devient C. Deux indicateurs de sécurité étaient déjà rouges en décembre 2026 ; une première pause d'entraînement fédérale ou européenne signifierait le scénario D. Un véritable blocus de Taïwan signifierait immédiatement le scénario E.

## 8. Quel serait l'impact ?

Plus grand que la dernière fois. Les hivers 1.0 et 2.0 ont surtout touché des groupes de recherche et un marché de niche. Aujourd'hui, l'IA est intégrée aux marchés de capitaux, à l'infrastructure énergétique et aux opérations quotidiennes.

| Domaine | Conséquence |
|---|---|
| Marchés financiers | Les valorisations chutent chez les fabricants de puces, les hyperscalers et les start-ups d'IA ; pertes sur les prêts adossés à des GPU |
| Fournisseurs | Consolidation : une poignée de concepteurs de modèles survivent, de nombreuses start-ups « AI wrapper » disparaissent |
| Sécurité | Les fenêtres de correctifs passent de semaines à quelques heures ; primes de cyber-assurance plus élevées ; la défense doit elle-même recourir à l'IA |
| Chaîne d'approvisionnement | Un bloc d'IA occidental et un bloc chinois ; en cas de crise à Taïwan, pénurie de puces pour tout l'informatique, pas seulement l'IA ; les Pays-Bas et ASML pris entre deux feux |
| Réglementation | Licences et évaluation des modèles puissants, éventuellement pauses d'entraînement temporaires |
| Directions informatiques | Budgets d'IA gelés, accent sur les cas d'usage éprouvés, dépendance à l'égard de fournisseurs susceptibles de disparaître |
| Marché du travail | Licenciements dans les équipes d'IA ; demande accrue de spécialistes de la sécurité |

Il y a aussi un côté positif. Comme après l'éclatement de la bulle internet, l'infrastructure reste, à un prix plus bas, et cela peut alimenter une seconde vague, plus durable. Pour les organisations qui ont des contrats d'IA en cours, cela signifie que le **risque fournisseur** (continuité, clauses de sortie, portabilité des données) devient plus important que le choix du modèle.

## 9. Les contre-arguments

L'objection la plus forte : contrairement aux deux vagues précédentes, celle-ci génère déjà des revenus réels et en croissance rapide.

- **Une demande réelle.** L'IA générative est utilisée et payée à grande échelle, notamment pour le développement logiciel et la relation client. En 1974 et en 1987, il n'existait pas de telle base d'utilisateurs.
- **Des poches profondes.** Les plus gros investisseurs financent le déploiement en grande partie avec leur flux de trésorerie d'exploitation, et pas seulement par la dette.
- **Baisse du coût par tâche.** Le prix par unité de production d'IA baisse rapidement, ce qui ouvre sans cesse de nouveaux cas d'usage.

Contre la voie de la sécurité : la même IA aide les défenseurs, avec l'application automatisée de correctifs, la revue de code et une détection plus rapide, et les exploits générés par l'IA ne fonctionnent pas toujours. Les appels à une pause relèvent aussi de l'intérêt personnel : celui qui est en tête profite de règles qui ralentissent les nouveaux venus. Et la menace sur Taïwan existe depuis des décennies sans blocus jusqu'ici. Enfin, deux hivers précédents constituent un petit échantillon, et « hiver » n'est pas une réalité unique et mesurable : une correction boursière et un ralentissement de la recherche sont des phénomènes différents.

## 10. Ce que je ferais en tant qu'organisation informatique

Ma conclusion : un hiver de l'IA 3.0 est réel, mais plus susceptible de venir de la sécurité ou de la géopolitique que de la déception. Les hivers précédents sont venus parce que l'IA pouvait trop peu. L'hiver 3.0 pourrait venir parce que l'IA peut trop et qu'elle est devenue trop importante. Mes conseils :

1. **Pilotez par les rendements, pas par les expérimentations.** N'investissez que dans des cas d'usage ayant un effet mesurable sur les coûts ou les revenus.
2. **Raccourcissez la fenêtre de correctifs.** Partez du principe d'une exploitation dans les heures qui suivent un correctif. Automatisez l'application des correctifs, limitez l'exposition à Internet des systèmes hérités et utilisez vous-même l'IA pour la détection.
3. **Maîtrisez le risque fournisseur.** Intégrez dans vos contrats d'IA des clauses de sortie, la portabilité des données et des accords de continuité. Évitez de dépendre d'un seul fournisseur de modèles.
4. **Gardez une architecture agnostique vis-à-vis des modèles.** Une couche d'abstraction permet de changer si un fournisseur disparaît ou est restreint.
5. **Cartographiez vos dépendances géopolitiques.** Sachez où se trouvent vos modèles, vos données et votre puissance de calcul, et quels services s'arrêtent en cas de pénurie de puces ou de sanctions. Intégrez un scénario Taïwan dans la planification de la continuité.
6. **Préparez-vous à la réglementation.** Tenez un registre des modèles et agents d'IA que vous utilisez, avec propriétaire, autorisations et flux de données. En termes ServiceNow : placez-les dans la CMDB comme n'importe quel autre produit.
7. **Suivez chaque trimestre les indicateurs de la section 7**, et revoyez votre stratégie d'IA si trois d'entre eux ou plus se dégradent en même temps.
8. **Conservez les connaissances en interne.** Lors des hivers précédents, les organisations qui avaient gardé leurs connaissances étaient celles qui ont pris la tête quand la vague suivante est arrivée.

_Pensez-vous qu'un troisième hiver de l'IA approche et, si oui, de quelle direction ? J'aimerais savoir comment votre organisation s'y prépare._
