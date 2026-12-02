---
title: "Drie manieren om AI in een servicedesk te zetten: Serval, ServiceNow en Xurrent"
excerpt: "ServiceNow, Serval en Xurrent beloven allemaal een servicedesk met AI, maar ze vertrekken vanuit een ander uitgangspunt en plaatsen de AI op andere plekken. Een neutrale vergelijking van functies, architectuur en technologie, uitsluitend gebaseerd op openbare informatie van leveranciers en publicaties van analisten."
source: "e27c59bafd4defa4"
---

ServiceNow, Serval en Xurrent beloven allemaal een servicedesk met AI, maar ze vertrekken vanuit een ander uitgangspunt en plaatsen de AI op andere plekken. Dit artikel vergelijkt ze op functies, architectuur en technologie, uitsluitend op basis van openbare informatie: documentatie van leveranciers, onafhankelijke reviews en publicaties van analisten. Er is geen leverancier om input gevraagd en er is niets zelf getest.

## Drie verschillende uitgangspunten

De drie platformen zijn ontworpen rond verschillende ideeën, en dat bepaalt waar elk het sterkst is. Dit is geen ranglijst: de juiste keuze hangt af van je omvang, processen, bestaande tooling en budget.

- **Serval** is een [AI-native helpdesk met toegangsbeheer en automatisering](https://serval.com/), opgericht in 2024 en gevestigd in San Francisco. Het kernidee is om de afhandeling van verzoeken end-to-end te automatiseren, waarbij mensen de uitzonderingen afhandelen.
- **ServiceNow** is een gevestigd enterpriseplatform dat [AI, data, workflows en security samenbrengt op één datamodel](https://www.servicenow.com/docs/r/platform-administration/how-now-platform-works.html). AI [ontwikkelt zich van ondersteunend via agentisch naar autonoom, verspreid over de licentieniveaus Foundation, Advanced en Prime](https://www.servicenow.com/docs/r/XRgEFx7nPN6ciT_BBIvnbg/YQiwIh0UNsqUGKnKcD1BQg).
- **Xurrent**, voorheen 4me, biedt [ITSM, enterprise service management en incident management op één platform, inclusief AI](https://www.xurrent.com/lp/lp-itsm-platform). Het idee is om snel een volledig ITIL-platform te configureren, met AI in elk pakket.

## Waar elk platform de AI plaatst

De drie platformen plaatsen AI op verschillende punten: achter gepubliceerde workflows, over één datamodel heen met governance-tools, of binnen een configureerbaar procesplatform.

<figure>
  <img src="/images/three-ways-ai-service-desk.svg" alt="Diagram met drie kolommen: Serval, ServiceNow en Xurrent. Elke kolom loopt van kanalen, via de AI-laag die met medewerkers praat, naar workflows, data en integraties." />
  <figcaption>Drie manieren om AI in een servicemanagementplatform te plaatsen. Het gemarkeerde vak in elke kolom is de AI die met medewerkers praat.</figcaption>
</figure>

Lees elke kolom van boven naar beneden: een verzoek komt binnen via een kanaal, een AI-laag handelt het af en het platform voert uit. Bij Serval voeden beheerders en de Catalyst-agent de laag met gepubliceerde workflows, en een persoon moet publiceren voordat de helpdeskagent er gebruik van kan maken. Serval kan draaien als cloud, hybride (met een worker in je eigen netwerk) of single-tenant in je eigen AWS-account. ServiceNow draait in een multi-instance cloud, met per klant een eigen instance en database en opties voor dataresidentie. Het beoordeelde materiaal van Xurrent beschrijft cloud-SaaS.

## Waar ze in de praktijk verschillen

Alle drie dekken de kern van de servicedesk af en draaien AI op large language models. Ze verschillen in hoe AI-acties worden beheerst, hoe toegang wordt gelicenseerd en wat er in één product wordt meegeleverd.

| Onderdeel | Serval | ServiceNow | Xurrent |
| --- | --- | --- | --- |
| AI-voordeur | Help Desk Agent lost verzoeken op in chat en e-mail door gepubliceerde workflows aan te roepen | [Otto](https://www.servicenow.com/in/platform/otto.html) combineert Now Assist, Moveworks en AI Experience; Virtual Agent ook bereikbaar vanuit [Teams en Copilot](https://www.servicenow.com/docs/r/Xh633tLbz1TiB0XwDksy6A/dQsRBM_FTLyyG5MYlyzjCg) | Sera AI virtual agent classificeert, routeert, vat samen en stelt kennisartikelen voor |
| Automatiseringen bouwen | Catalyst maakt concepten van workflows, formulieren en dashboards op basis van natuurlijke taal of ticketgeschiedenis | AI Agent Studio: kant-en-klare agents configureren in Foundation en Advanced, nieuwe agents bouwen vanuit natuurlijke taal in Prime | Automation Builder maakt concept-workflows op basis van beschrijvingen in gewone taal |
| Beheersing van AI-acties | [Agent kan alleen workflows aanroepen die beheerders al hebben gepubliceerd](https://www.computerworld.com/?p=4216413) | [Agents draaien onder access control lists en gebruikersidentiteiten](https://www.servicenow.com/docs/r/m4LmCVvkm6_8u3nlIuep5Q/JN0MxyMs3qPH_SOt9xgiwA); elke Otto-actie wordt vastgelegd in AI Control Tower | AI respecteert bestaande rechten; AI-beslissingen worden als AI gelabeld |
| Procesdiepte | Request-, incident-, problem-, change-, catalogus- en toegangsbeheer | Foundation dekt incident, request, asset en CMDB; Advanced voegt major incident, on-call, change en problem toe | 19 ITIL 4-practices out of the box |
| Buiten IT | IT-, HR-, finance- en juridische dienstverlening | HR Service Delivery en Customer Service Management als aparte productlijnen | Afdelingsportalen met eigen SLA's; gebouwd voor MSP's |
| Integraties | Honderden tools; tweezijdige synchronisatie met ServiceNow en Jira Service Management | Integration Hub naar 200+ systemen; MCP-server voor externe AI-tools zoals Copilot Studio | API-first connectoren voor identiteit, monitoring, HRIS en chat |
| Talen | Niet beschreven in het beoordeelde materiaal | 24 taalpakketten, waaronder Nederlands | Interface in 15 talen; automatische vertaling van notities in meer dan 57 |

Leveranciers staan overal in alfabetische volgorde, en "niet beschreven" betekent dat de functionaliteit niet genoemd werd in het beoordeelde materiaal, niet dat ze ontbreekt.

## Wat de analisten zeggen

Gartner en Forrester bestrijken beide deze markt, maar geen van beide rapporten vergelijkt deze drie producten rechtstreeks met elkaar. Onderstaande plaatsingen zijn zoals gepubliceerd of zoals aangekondigd door de leveranciers, en een plaatsing beschrijft de positie van een leverancier in één onderzoek, niet de geschiktheid voor jouw organisatie. Gartner en Forrester bevelen geen enkele leverancier aan.

| Rapport | Wat openbare bronnen laten zien |
| --- | --- |
| [Gartner Magic Quadrant for IT Service Management Platforms, 27 juli 2026](https://www.gartner.com/en/documents/8168829) (16 leveranciers) | [ServiceNow kondigde een plaatsing als Leader aan](https://www.servicenow.com/workflow/news/magic-quadrant-leader-itsm-why-that-matters.html). [Xurrent geeft aan Niche Player te zijn](https://www.xurrent.com/whitepapers/taking-your-multi-vendor-ecosystem-to-the-next-generation), de eerste keer dat het is opgenomen. Serval: niet vermeld in de beoordeelde bronnen |
| [Gartner Magic Quadrant for AI Applications in ITSM](https://www.gartner.com/en/documents/8270821), edities 2025 en 2026 | [ServiceNow geeft aan Leader te zijn in de editie van 2026](https://www.servicenow.com/lpayr/gartner-magic-quadrant-ai-applications-itsm.html) en [de enige Leader in 2025](https://www.servicenow.com/blogs/2025/leader-ai-applications-itsm). Serval en Xurrent: niet beschreven in de beoordeelde bronnen |
| [Forrester Wave: Enterprise Service Management Platforms, Q4 2025](https://www.forrester.com/report/the-forrester-wave-tm-enterprise-service-management-platforms-q4-2025/RES187842) (15 aanbieders) | Plaatsingen van de drie platformen: niet beschreven in de beoordeelde bronnen |

Twee dingen zijn goed om in gedachten te houden bij het lezen hiervan. Serval is opgericht in 2024 en is nieuwer dan de andere twee, wat kan verklaren waarom de dekking door analisten tot nu toe beperkt is. En de volledige rapporten zitten achter een abonnement, dus dit gedeelte leunt op samenvattingen en aankondigingen van leveranciers: lees de rapporten zelf voordat je op een plaatsing vertrouwt.

## Wat het kost

Geen van de drie publiceert een volledige prijslijst voor het servicemanagementproduct, dus de werkelijke kosten zijn niet te vergelijken met openbare bronnen. Wat wel te vergelijken is, is de licentiegrondslag.

- **Serval:** [de prijs wordt bepaald via een begeleide pilot, afgestemd op gebruik](https://expertinsights.com/it-management/serval-par). De pilot kent vier fasen met een vaste deployment engineer.
- **ServiceNow:** [prijs op aanvraag](https://www.servicenow.com/uk/products/itsm/pricing.html). ITSM wordt verkocht als Foundation, Advanced en Prime. AI-gebruik wordt gemeten in Assist-eenheden: [headless acties via de MCP-server putten uit dezelfde Assist-valuta als Now Assist en AI Agents](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-opens-its-full-system-of-action-to-every-AI-Agent-in-the-enterprise/default.aspx).
- **Xurrent:** [prijs per specialist-gebruiker, met gedetailleerde prijzen op aanvraag](https://www.xurrent.com/pricing). De leverancier geeft aan dat [AI is inbegrepen, zonder verplichte add-ons en zonder langlopend contract](https://www.xurrent.com/lp/lp-itsm-platform).

Hoe elke leverancier AI-gebruik in rekening brengt naarmate dat groeit, is het punt om op te letten. Geen openbare bron die ik vond beschrijft prijzen per eenheid voor AI bij Serval of Xurrent.

## Kiezen tussen de drie

Het juiste platform hangt af van de organisatie. Deze tabel laat zien wanneer elke aanpak meestal past en waar je bij een evaluatie op moet letten.

| Platform | Past vaak wanneer | Om te controleren |
| --- | --- | --- |
| Serval | Het aantal verzoeken hoog en repetitief is en het team het prettig vindt om gegenereerde workflows te controleren voor ze live gaan; het kan ook bovenop een bestaande ITSM-oplossing draaien | Diepgang van change, problem en CMDB voor jouw processen; taalondersteuning; prijsstelling via een pilot |
| ServiceNow | IT-, HR- en klantworkflows één datamodel moeten delen, of ServiceNow al in gebruik is | Welk niveau en welk AI-tegoed jouw gebruik dekken; licenties over modules heen; omvang van de implementatie |
| Xurrent | Meerdere afdelingen of klanten aparte portalen en SLA's nodig hebben en incidentrespons en statuspagina's in hetzelfde platform moeten zitten | Prijs per specialist-gebruiker bij jouw omvang; of behoeften aan just-in-time toegang gedekt zijn |

## Over dit artikel

Opgesteld door JAVC op basis van openbare documentatie van leveranciers, pagina's geschreven door leveranciers, onafhankelijke reviews en publicaties van analisten. Er is niets zelf getest en er is geen leverancier om input gevraagd. Producten veranderen snel, dus controleer de actuele informatie van de leveranciers voordat je beslist. Product- en bedrijfsnamen zijn handelsmerken van hun respectieve eigenaren. Correcties zijn welkom.

## Bronnen

- [Startpagina van Serval](https://serval.com/) en [documentatie](https://docs.serval.com/sections/documentation/overview/welcome.md)
- [Expert Insights-review van Serval](https://expertinsights.com/it-management/serval-par)
- [Computerworld-interview met de CEO van Serval](https://www.computerworld.com/?p=4216413)
- [ServiceNow ITSM-pakketten](https://www.servicenow.com/uk/products/itsm/pricing.html) en [productniveaus](https://www.servicenow.com/docs/r/XRgEFx7nPN6ciT_BBIvnbg/YQiwIh0UNsqUGKnKcD1BQg)
- [ServiceNow Otto](https://www.servicenow.com/in/platform/otto.html) en [Otto en Moveworks in elk product](https://www.servicenow.com/community/employee-center-forum/servicenow-otto-amp-moveworks-ai-in-every-product/m-p/3544614)
- [ServiceNow: Now Assist in Virtual Agent met Microsoft Copilot](https://www.servicenow.com/docs/r/Xh633tLbz1TiB0XwDksy6A/dQsRBM_FTLyyG5MYlyzjCg)
- [Persbericht ServiceNow over Action Fabric en MCP-server](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-opens-its-full-system-of-action-to-every-AI-Agent-in-the-enterprise/default.aspx)
- [Xurrent ITSM-platformpagina](https://www.xurrent.com/lp/lp-itsm-platform), [prijzen](https://www.xurrent.com/pricing) en [AI-functies en beveiliging](https://www.xurrent.com/de/blog/xurrent-ai-capabilities-features-security)
- [Gartner: Magic Quadrant for ITSM Platforms (samenvatting)](https://www.gartner.com/en/documents/8168829) en [AI Applications in ITSM (samenvatting)](https://www.gartner.com/en/documents/8270821)
- [Forrester Wave: Enterprise Service Management Platforms, Q4 2025](https://www.forrester.com/report/the-forrester-wave-tm-enterprise-service-management-platforms-q4-2025/RES187842)
- [Aankondiging ServiceNow: Leader in de ITSM Magic Quadrant 2026](https://www.servicenow.com/workflow/news/magic-quadrant-leader-itsm-why-that-matters.html)
- [Xurrent: erkenning door Gartner](https://www.xurrent.com/whitepapers/taking-your-multi-vendor-ecosystem-to-the-next-generation)
