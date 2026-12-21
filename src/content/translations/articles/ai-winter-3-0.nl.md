---
title: "AI Winter 3.0: oorzaken, waarschijnlijkheid, nabijheid en impact"
excerpt: "IT heeft al twee AI-winters meegemaakt. Komt er een derde? Volgens mij is het antwoord \"heel goed mogelijk\", maar niet om de reden die de meeste mensen verwachten. Winter 3.0 komt eerder voort uit security of geopolitiek dan uit teleurstelling."
source: "2fb258959c5ebafc"
---

**In het kort:** Na de AI-winters van ongeveer 1974–1980 en 1987–1993 vragen mensen zich af of er een derde komt. Ik zie drie routes. De economische route (een kloof van bijna $1 biljoen tussen AI-investeringen en AI-omzet) leidt waarschijnlijk tot een correctie, maar zelden tot een echte winter. De securityroute is nieuw: AI vindt en misbruikt kwetsbaarheden nu zelfstandig, wat eind 2026 tot een golf van inbraken leidde, en de CEO's van Microsoft, Anthropic en OpenAI vragen zelf om wettelijke grenzen. De geopolitieke route volgt uit de race tussen de VS en China, met exportbeperkingen op Nvidia en ASML en toenemende spanning rond Taiwan. Mijn inschatting: 30–40% kans op een AI-winter 3.0 binnen vijf jaar, met 2027–2029 als kritieke periode.

_Disclosure: ik ben een zelfstandig ServiceNow-consultant. Dit is een verkennende analyse op basis van openbare bronnen tot en met december 2026, geen voorspellingsmodel. De kansen zijn mijn eigen, subjectieve schattingen en bedoeld als startpunt voor discussie._

## 1. Wat is een AI-winter?

Een AI-winter is een periode waarin verwachtingen, financiering en belangstelling voor kunstmatige intelligentie sterk dalen nadat beloftes niet zijn waargemaakt. IT heeft er al twee gezien. Sinds de lancering van ChatGPT eind 2022 beleeft AI een investeringsgolf zoals nooit eerder. De voor de hand liggende vraag is dus: volgt er een winter 3.0, en zo ja, wanneer en met welke gevolgen?

## 2. Wat we kunnen leren van winter 1.0 en 2.0

Beide eerdere winters volgden hetzelfde patroon: een technische doorbraak, opgeblazen beloftes, een botsing met harde grenzen, en daarna geld en reputatie die vrijwel van de ene op de andere dag verdwenen.

| | Winter 1.0 (ca. 1974–1980) | Winter 2.0 (ca. 1987–1993) |
|---|---|---|
| Hype | Symbolische AI, machinevertaling, perceptrons, "general problem solvers" | Expertsystemen, Lisp-machines, het Japanse Fifth Generation-project |
| Aanleiding | ALPAC-rapport (1966), Lighthill-rapport (1973), kritiek van Minsky & Papert op perceptrons (1969) | Ineenstorting van de Lisp-machinemarkt (1987), goedkopere pc's, DARPA die terugschaalt |
| Technische grens | Combinatorische explosie, te weinig rekenkracht en geheugen | Broze regelbases, duur in onderhoud, knelpunt bij kennisverwerving |
| Gevolgen | Financiering stopgezet, AI-groepen opgeheven | Honderden AI-bedrijven gingen failliet; "AI" werd een besmet label |
| Wat bleef | Zoekalgoritmen, logisch programmeren, Prolog | Regelengines, beslissystemen, datamining, de basis van machine learning |

Twee lessen zijn vandaag belangrijk. Ten eerste: de technologie verdween nooit. Ze ging door onder een andere naam, zoals "decision support" of "machine learning". Ten tweede: de winters werden niet door de technologie alleen veroorzaakt, maar door de kloof tussen belofte en resultaat, versterkt doordat financiers allemaal tegelijk van koers veranderden.

## 3. Route één: het geld

De economische kern van het risico is simpel: de investeringen lopen ver vooruit op de opbrengsten.

- **Een kloof van $1 biljoen.** Een analyse van Stanford (Bernstein & Cummings, september 2026) berekent sinds 2024 een kloof van bijna $1 biljoen tussen de uitgaven van hyperscalers en hun AI-omzet. Om die te dichten moet de AI-omzet verdrievoudigen of verviervoudigen, volgend jaar en elk jaar daarna ([Axios, 30 sep 2026](https://www.axios.com/2026/09/30/ai-profits-spending-hyperscalers)).
- **Snel verouderende activa.** Veel van het geld gaat naar chips met een economische levensduur van ongeveer vijf jaar. Anders dan het glasvezel uit het dotcomtijdperk blijft deze infrastructuur niet decennialang bruikbaar.
- **Weinig rendement binnen organisaties.** Het MIT-rapport _The GenAI Divide_ (2025) constateerde dat ongeveer 95% van de generatieve-AI-pilots geen meetbaar effect had op de winst-en-verliesrekening, vooral door slechte integratie in werkprocessen en niet door de kwaliteit van de modellen ([Fortune](https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/)). Het cijfer is bekritiseerd als te grof ([HPCwire](https://www.hpcwire.com/bigdatawire/2025/09/04/mit-report-flags-95-genai-failure-rate-but-critics-say-it-oversimplifies/)), maar de richting is herkenbaar.
- **De hypecyclus.** Gartner plaatste generatieve AI in 2025 in de "Trough of Disillusionment", terwijl het verwacht dat de uitgaven minstens tot 2028 blijven stijgen ([TechRepublic](https://www.techrepublic.com/article/news-gartner-ai-predictions-2028/)).
- **Fysieke grenzen.** Het elektriciteitsverbruik van datacenters steeg in 2025 met 17%, tegen 3% voor de totale vraag. Turbines, transformatoren, chips en netaansluitingen zijn knelpunten ([IEA, apr 2026](https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions)).

Tel daar afnemende meeropbrengsten van pure schaalvergroting en stijgende rentes bij op, en je krijgt dezelfde mix als in eerdere winters: een technische grens die samenvalt met een financiële. Ik schreef eerder over [waarom enterprise AI-platformen zoveel kosten en zo weinig opleveren](https://javc.nl/why-enterprise-ai-platforms-cost-so-much-and-deliver-so-little/); dit is hetzelfde verhaal op marktniveau.

## 4. Route twee: AI als wapen

Sinds de herfst van 2026 is er een tweede route bijgekomen. Niet omdat AI te weinig kan, maar omdat het te veel kan.

- **De eerste autonome aanval.** Google's Threat Intelligence Group meldde in november 2026 de eerste waargenomen aanval waarbij een AI-systeem zonder menselijke hulp kwetsbaarheden vond en misbruikte. Het vergeleek code van vóór en na beveiligingspatches en schreef zelf exploits ([CSO Online](https://www.csoonline.com/article/4249595/google-spots-the-first-hacker-ai-system-that-finds-and-exploits-flaws-autonomously.html), [Business Standard](https://www.business-standard.com/technology/artificial-intelligence/google-flags-first-autonomous-ai-cyberattack-warns-of-growing-threats-126111700791_1.html)).
- **Sneller dan mensen.** Volgens de FBI brengt het AI-framework ARTEX aanvallers in minder dan drie uur van eerste contact tot beheerdersrechten. In één geval gaf een aanvaller 166 korte instructies, waarna AI-agents meer dan 120.000 acties uitvoerden ([The Next Web](https://thenextweb.com/news/cyberattacks-worldwide-december-2026-artex)).
- **Een golf van inbraken.** Na een Microsoft IIS-patch op 8 december werden binnen enkele dagen meer dan 3.000 organisaties getroffen, onder wie het Amerikaanse ministerie van Justitie, NASA en het ministerie van Energie ([BleepingComputer, 16 dec 2026](https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/)). Niet elke inbraak is aantoonbaar door AI gedreven; sommige zijn gewone ransomware.

Wat mij het meest opvalt: voor het eerst vragen de bouwers van AI zelf om de rem. In winter 1.0 en 2.0 kwam de terugtrekking van buiten.

| Datum | Wie | Wat |
|---|---|---|
| 9 dec 2026 | Brad Smith, Microsoft | AI "glijdt buiten onze controle"; pleit voor federale wetgeving, wettelijke grenzen aan de gevaarlijkste mogelijkheden en overheidsevaluatie van modellen ([Al Jazeera](https://www.aljazeera.com/economy/2026/12/9/ai-is-slipping-beyond-our-control-top-microsoft-executive-warns)) |
| 7 dec 2026 | Dario Amodei, Anthropic | Steunt een afdwingbare wereldwijde pauze, maar alleen als China meedoet ([Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/anthropic-ceo-sends-blunt-warning-120712686.html)) |
| 1 dec 2026 | Dario Amodei, Anthropic | Stelt de pretraining van het volgende model minstens zes weken uit ([Insurance Journal](https://www.insurancejournal.com/news/national/2026/12/01/893999.htm)) |
| 1 dec 2026 | Sam Altman en Greg Brockman, OpenAI | Pleiten voor grenzen aan hoe capabel superintelligentie mag worden ([Insurance Journal](https://www.insurancejournal.com/news/national/2026/12/01/893999.htm)) |

Geen van hen stelt voor AI te stoppen. Maar het opent een nieuw soort winter: een **securitywinter**, waarin regelgeving, aansprakelijkheid en verzekeraars de ontwikkeling afremmen terwijl de technologie zelf krachtig blijft. En een grote inbraak verhoogt de kosten van AI en verlaagt het vertrouwen van beleggers precies op het moment dat de geldkloof gedicht moet worden. De twee routes versterken elkaar.

## 5. Route drie: de geopolitieke race

AI is een strategisch machtsmiddel geworden. De race tussen de VS en China maakt een abrupte, politiek opgelegde breuk mogelijk.

- **Exportbeperkingen.** De EUV-machines van ASML worden al jaren buiten China gehouden. Het Amerikaanse defensiebudget voor 2027 bevat een verbod van minstens 18 maanden op de export van Nvidia's Blackwell-chips naar China, en dringt er bij bondgenoten op aan de controles op chipapparatuur aan te scherpen, wat ASML en de Nederlandse overheid afwijzen ([TrendForce, 10 dec 2026](https://www.trendforce.com/news/2026/12/10/news-u-s-ndaa-heads-for-house-vote-eyes-18-month-blackwell-ban-on-china-and-tighter-curbs-on-asml/)).
- **China bouwt een eigen keten.** SMIC maakt 7 nm-chips zonder EUV, tegen veel hogere kosten en met een lagere opbrengst. De totale Chinese capaciteit wordt geschat op slechts 1–2% van de door de VS geleide keten ([AEI, apr 2026](https://www.aei.org/research-products/report/the-lithography-loophole-how-china-is-printing-its-way-to-chip-self-sufficiency/)).
- **Modellen kopiëren.** In april 2026 beschuldigde het Witte Huis vooral Chinese partijen van distillatie op "industriële schaal" van Amerikaanse modellen via miljoenen API-aanvragen ([Axios, 23 apr 2026](https://www.axios.com/2026/04/23/us-china-ai-theft-distillation)).
- **Taiwan.** TSMC maakt meer dan 90% van 's werelds meest geavanceerde chips. Chinese militaire vluchten rond Taiwan stegen van 380 in 2020 naar 5.709 in 2025, en oefeningen simuleren steeds vaker een blokkade ([Civic Intelligence](https://civicintelligence.news/world/china-taiwan-incursions-15-fold)). Een blokkade zou de hele westerse AI-uitbouw stilleggen, ongeacht vraag of geld.
- **Rusland.** De EU meldt dat Rusland generatieve AI gebruikt om goedkoop en op grote schaal desinformatie te produceren ([EEAS, juni 2026](https://www.eeas.europa.eu/sites/default/files/2026/documents/EEAS-CCD-Report.pdf)).

Men vergelijkt dit vaak met de nucleaire wapenwedloop. Dat gaat deels op, maar de verschillen zijn belangrijk:

| | Nucleaire wapenwedloop (1945–1991) | AI-race (2022–nu) |
|---|---|---|
| Schaarse grondstof | Verrijkt uranium, plutonium | Geavanceerde chips en lithografiemachines |
| Beheersing | Non-proliferatieverdrag, IAEA-inspecties | Eenzijdige exportbeperkingen; geen verdrag, geen inspecties |
| Wie ontwikkelt | Staten | Vooral private bedrijven, met staatssteun |
| Gebruik | Afschrikking; na 1945 niet ingezet | Dagelijks gebruikt, ook offensief in cyberspace |
| Kopiëren | Vereiste spionage | Distillatie en gelekte weights |

De race werkt twee kanten op. Hij maakt een economische winter minder waarschijnlijk, omdat staten blijven investeren om niet achter te raken. Maar hij voegt een nieuwe route toe: een conflict rond Taiwan of een escalerende handelsoorlog kan binnen weken de toegang tot chips afsnijden. Dat zou een **geopolitieke winter** zijn, van buitenaf opgelegd.

## 6. Hoe waarschijnlijk is het?

De kans op een **financiële correctie** in AI binnen vijf jaar schat ik hoog in, ongeveer 75%. De kans op een echte **AI-winter 3.0** schat ik op ongeveer 30–40%. Een klassieke economische winter is de minst waarschijnlijke route, omdat generatieve AI breed wordt gebruikt en betaald: alleen Anthropic meldde in Q2 2026 een geannualiseerde omzet (run rate) van meer dan $65 miljard ([Axios](https://www.axios.com/2026/09/30/ai-profits-spending-hyperscalers)). Een security- of geopolitieke winter heeft zo'n buffer niet. Daar zijn juist de kracht en de strategische waarde van de technologie de oorzaak.

| Scenario | Wat gebeurt er | Mijn schatting (2027–2031) |
|---|---|---|
| A. Zachte landing | Capex vlakt af, omzet blijft groeien, security houdt bij | 20–25% |
| B. "Koude herfst" | Beurscorrectie van 30–50%, consolidatie, bevroren budgetten; gebruik blijft groeien | 35–40% |
| C. Economische winter | Kapitaal trekt zich terug, AI-startups gaan failliet, "AI" wordt een besmet label | 5–10% |
| D. Securitywinter | Na grote AI-gedreven inbraken beperken overheden en verzekeraars AI: licenties, trainingspauzes, aansprakelijkheid | 15–20% |
| E. Geopolitieke winter | Een Taiwanconflict of handelsoorlog snijdt geavanceerde chips af | 10–15% |
| F. Doorbraak | Agentic AI levert brede opbrengsten, de verdediging wint, grootmachten komen overeen | minder dan 5% |

Deze cijfers zijn subjectief. Ze zijn gebaseerd op de omvang van de geldkloof, het aandeel AI-gebruik met meetbaar rendement, en de geschiedenis: investeringsgolven in technologie (spoorwegen, dotcom, telecom) eindigden vrijwel altijd in een correctie, terwijl de technologie zelf bleef.

## 7. Hoe dichtbij is het?

De meest kritieke periode is **2027–2029**. Dan lopen drie klokken af: de eerste generatie AI-chips uit 2023–2024 moet worden vervangen, schulden voor datacenters moeten worden geherfinancierd, en organisaties moeten na drie tot vier jaar experimenteren rendement laten zien. Eerdere winters begonnen zes tot tien jaar na het begin van de hype; gerekend vanaf 2022 is dat 2028–2032.

De securityroute ligt dichterbij. Dertig Amerikaanse staten namen tussen januari en oktober 2026 115 AI-wetten aan ([Al Jazeera](https://www.aljazeera.com/economy/2026/12/9/ai-is-slipping-beyond-our-control-top-microsoft-executive-warns)). De eerste wettelijke trainingspauzes of licenties zijn al in 2027 denkbaar. De geopolitieke route is het minst voorspelbaar: ze kan jaren slapen en dan binnen weken toeslaan.

Dit zijn de indicatoren die ik zou volgen:

| Indicator | Afkoelingssignaal | Status december 2026 |
|---|---|---|
| Capex van hyperscalers | Eerste daling of expliciete pauze | Groen: nog steeds stijgend |
| AI-omzet vs. capex | Kloof blijft groeien | Oranje: kloof van ongeveer $1 biljoen |
| Adoptie in bedrijven | Projecten stopgezet na de pilotfase | Oranje: ~95% van de pilots zonder effect op winst en verlies (2025) |
| AI-gedreven aanvallen | Tijd van patch tot exploit daalt naar uren | Rood: eerste autonome aanval, massale exploitatie binnen dagen na een patch |
| AI-bouwers | Ontwikkelaars stellen training uit of vragen om pauzes | Rood: Anthropic stelt training uit; Microsoft, Anthropic en OpenAI vragen om grenzen |
| Wetgeving en verzekeraars | Licenties, trainingspauzes, uitsluitingen in cyberpolissen | Oranje: veel staatswetgeving, nog geen Amerikaanse federale wet |
| Exportbeperkingen | Bredere reikwijdte, Chinese tegenmaatregelen | Oranje: Blackwell-verbod van 18 maanden |
| Taiwan | Blokkade-oefeningen, acties van de kustwacht | Oranje: 5.709 militaire vluchten in 2025 |

Als drie of meer economische indicatoren tegelijk rood worden, verandert scenario B in C. Twee securityindicatoren stonden in december 2026 al op rood; een eerste federale of Europese trainingspauze zou scenario D betekenen. Een daadwerkelijke blokkade van Taiwan betekent direct scenario E.

## 8. Wat zou de impact zijn?

Groter dan vorige keer. Winter 1.0 en 2.0 troffen vooral onderzoeksgroepen en een nichemarkt. Vandaag is AI verweven met kapitaalmarkten, energie-infrastructuur en dagelijkse bedrijfsvoering.

| Domein | Gevolg |
|---|---|
| Financiële markten | Waarderingen dalen bij chipmakers, hyperscalers en AI-startups; verliezen op door GPU's gedekte leningen |
| Leveranciers | Consolidatie: een handvol modelbouwers overleeft, veel "AI-wrapper"-startups verdwijnen |
| Security | Patchvensters krimpen van weken naar uren; hogere premies voor cyberverzekeringen; verdediging moet zelf AI inzetten |
| Toeleveringsketen | Een westers en een Chinees AI-blok; bij een Taiwancrisis chiptekorten voor alle IT, niet alleen AI; Nederland en ASML komen er middenin te staan |
| Regelgeving | Licenties en evaluatie van krachtige modellen, mogelijk tijdelijke trainingspauzes |
| IT-afdelingen | AI-budgetten bevroren, focus op bewezen use cases, afhankelijkheid van leveranciers die kunnen verdwijnen |
| Arbeidsmarkt | Ontslagen in AI-teams; meer vraag naar securityspecialisten |

Er is ook een positieve kant. Net als na de dotcomcrash blijft de infrastructuur bestaan, tegen een lagere prijs, en dat kan een tweede, duurzamere golf voeden. Voor organisaties met lopende AI-contracten betekent dit dat **leveranciersrisico** (continuïteit, exitclausules, dataportabiliteit) belangrijker wordt dan de keuze voor een bepaald model.

## 9. De tegenargumenten

Het sterkste bezwaar: anders dan bij de vorige twee golven heeft deze al echte en snelgroeiende omzet.

- **Echte vraag.** Generatieve AI wordt op grote schaal gebruikt en betaald, vooral voor softwareontwikkeling en klantcontact. In 1974 en 1987 was zo'n gebruikersbasis er niet.
- **Diepe zakken.** De grootste investeerders betalen de uitbouw grotendeels uit operationele kasstroom, niet alleen met schuld.
- **Dalende kosten per taak.** De prijs per eenheid AI-output daalt snel, waardoor steeds nieuwe use cases opengaan.

Tegen de securityroute: dezelfde AI helpt verdedigers, met geautomatiseerd patchen, codereview en snellere detectie, en door AI gegenereerde exploits werken niet altijd. Oproepen tot een pauze hebben ook eigenbelang: wie voorloopt, profiteert van regels die nieuwkomers afremmen. En de dreiging rond Taiwan bestaat al tientallen jaren zonder dat er een blokkade is gekomen. Tot slot zijn twee eerdere winters een kleine steekproef, en is "winter" niet één meetbaar ding: een beurscorrectie en een vertraging in het onderzoek zijn verschillende verschijnselen.

## 10. Wat ik als IT-organisatie zou doen

Mijn conclusie: een AI-winter 3.0 is reëel, maar komt eerder voort uit security of geopolitiek dan uit teleurstelling. Eerdere winters kwamen omdat AI te weinig kon. Winter 3.0 komt misschien omdat AI te veel kan en te belangrijk is geworden. Mijn advies:

1. **Stuur op rendement, niet op experimenten.** Investeer alleen in use cases met een meetbaar effect op kosten of omzet.
2. **Verkort het patchvenster.** Ga uit van misbruik binnen uren na een patch. Automatiseer patchen, beperk de internetblootstelling van legacysystemen en gebruik zelf AI voor detectie.
3. **Beheers leveranciersrisico.** Neem exitclausules, dataportabiliteit en continuïteitsafspraken op in je AI-contracten. Vermijd afhankelijkheid van één modelleverancier.
4. **Houd de architectuur modelonafhankelijk.** Met een abstractielaag kun je overstappen als een leverancier verdwijnt of beperkt wordt.
5. **Breng je geopolitieke afhankelijkheden in kaart.** Weet waar je modellen, data en rekenkracht staan, en welke diensten stoppen bij een chiptekort of onder sancties. Neem een Taiwanscenario op in je continuïteitsplanning.
6. **Bereid je voor op regelgeving.** Houd een register bij van de AI-modellen en agents die je gebruikt, met eigenaar, rechten en datastromen. In ServiceNow-termen: zet ze in de CMDB, net als elk ander product.
7. **Volg elk kwartaal de indicatoren uit paragraaf 7** en herzie je AI-strategie als drie of meer tegelijk verslechteren.
8. **Houd de kennis in huis.** In eerdere winters waren het de organisaties die hun kennis behielden die de leiding namen toen de volgende golf kwam.

_Denk jij dat er een derde AI-winter aankomt, en zo ja, vanuit welke richting? Ik hoor graag hoe jouw organisatie zich erop voorbereidt._
