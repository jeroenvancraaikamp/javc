---
title: "Drei Wege, KI im Service Desk einzusetzen: Serval, ServiceNow und Xurrent"
excerpt: "ServiceNow, Serval und Xurrent versprechen alle einen KI-gestützten Service Desk, setzen aber an unterschiedlichen Punkten an und platzieren die KI an unterschiedlichen Stellen. Ein neutraler Vergleich von Funktionen, Architektur und Technologie, der ausschließlich auf öffentlichen Herstellerinformationen und Analystenveröffentlichungen beruht."
source: "e27c59bafd4defa4"
---

ServiceNow, Serval und Xurrent versprechen alle einen KI-gestützten Service Desk, setzen aber an unterschiedlichen Punkten an und platzieren die KI an unterschiedlichen Stellen. Dieser Artikel vergleicht sie hinsichtlich Funktionen, Architektur und Technologie und stützt sich dabei ausschließlich auf öffentliche Informationen: Herstellerdokumentation, unabhängige Testberichte und Analystenveröffentlichungen. Es wurde kein Hersteller um Input gebeten, und es wurden keine praktischen Tests durchgeführt.

## Drei unterschiedliche Ausgangspunkte

Die drei Plattformen wurden auf Basis unterschiedlicher Ideen entwickelt, und das bestimmt, wo jede von ihnen am stärksten ist. Dies ist kein Ranking: Die richtige Wahl hängt von Ihrer Größe, Ihren Prozessen, den vorhandenen Tools und Ihrem Budget ab.

- **Serval** ist ein [KI-nativer Help Desk mit Zugriffsmanagement und Automatisierung](https://serval.com/), gegründet 2024 und ansässig in San Francisco. Die Kernidee besteht darin, die Bearbeitung von Anfragen durchgängig zu automatisieren, während Menschen sich um die Ausnahmen kümmern.
- **ServiceNow** ist eine etablierte Enterprise-Plattform, die [KI, Daten, Workflows und Sicherheit auf einem gemeinsamen Datenmodell zusammenführt](https://www.servicenow.com/docs/r/platform-administration/how-now-platform-works.html). Die KI [entwickelt sich über die Lizenzstufen Foundation, Advanced und Prime hinweg von unterstützend über agentisch bis autonom](https://www.servicenow.com/docs/r/XRgEFx7nPN6ciT_BBIvnbg/YQiwIh0UNsqUGKnKcD1BQg).
- **Xurrent**, früher 4me, bietet [ITSM, Enterprise Service Management und Incident Management auf einer Plattform, inklusive KI](https://www.xurrent.com/lp/lp-itsm-platform). Die Idee: eine vollständige ITIL-Plattform schnell konfigurieren, mit KI in jeder Stufe.

## Wo die einzelnen Plattformen die KI platzieren

Die drei Plattformen platzieren die KI an unterschiedlichen Stellen: hinter veröffentlichten Workflows, über ein einziges Datenmodell mit Governance-Werkzeugen hinweg oder innerhalb einer konfigurierbaren Prozessplattform.

<figure>
  <img src="/images/three-ways-ai-service-desk.svg" alt="Diagramm mit drei Spalten: Serval, ServiceNow und Xurrent. Jede Spalte reicht von den Kanälen über die KI-Schicht, die mit den Mitarbeitenden kommuniziert, bis zu Workflows, Daten und Integrationen." />
  <figcaption>Drei Arten, KI in einer Service-Management-Plattform zu platzieren. Das hervorgehobene Feld in jeder Spalte ist die KI, die mit den Mitarbeitenden kommuniziert.</figcaption>
</figure>

Lesen Sie jede Spalte von oben nach unten: Eine Anfrage gelangt über einen Kanal herein, eine KI-Schicht bearbeitet sie, und die Plattform handelt. Bei Serval speisen Admins und der Catalyst-Agent die Schicht der veröffentlichten Workflows, und eine Person muss veröffentlichen, bevor der Help-Desk-Agent etwas nutzen kann. Serval kann als Cloud, hybrid (ein Worker in Ihrem Netzwerk) oder Single-Tenant in Ihrem eigenen AWS-Konto betrieben werden. ServiceNow läuft in einer Multi-Instance-Cloud, mit einer dedizierten Instanz und Datenbank pro Kunde sowie Optionen zur Datenresidenz. Das geprüfte Material zu Xurrent beschreibt Cloud-SaaS.

## Wo sie sich in der Praxis unterscheiden

Alle drei decken den zentralen Service Desk ab und betreiben KI auf Basis großer Sprachmodelle. Sie unterscheiden sich darin, wie KI-Aktionen gesteuert werden, wie der Zugriff lizenziert wird und was in einem Produkt enthalten ist.

| Bereich | Serval | ServiceNow | Xurrent |
| --- | --- | --- | --- |
| KI-Eingangstür | Der Help Desk Agent löst Anfragen in Chat und E-Mail, indem er veröffentlichte Workflows aufruft | [Otto](https://www.servicenow.com/in/platform/otto.html) vereint Now Assist, Moveworks und AI Experience; der Virtual Agent ist auch über [Teams und Copilot](https://www.servicenow.com/docs/r/Xh633tLbz1TiB0XwDksy6A/dQsRBM_FTLyyG5MYlyzjCg) erreichbar | Der virtuelle Agent Sera AI klassifiziert, leitet weiter, fasst zusammen und schlägt Wissensartikel vor |
| Erstellung von Automatisierungen | Catalyst erstellt Entwürfe für Workflows, Formulare und Dashboards aus natürlicher Sprache oder der Ticket-Historie | AI Agent Studio: vorgefertigte Agenten konfigurieren in Foundation und Advanced, neue aus natürlicher Sprache bauen in Prime | Automation Builder erstellt Workflow-Entwürfe aus Beschreibungen in einfacher Sprache |
| Kontrolle der KI-Aktionen | [Der Agent kann nur Workflows aufrufen, die Admins bereits veröffentlicht haben](https://www.computerworld.com/?p=4216413) | [Agenten laufen unter Access Control Lists und Benutzeridentitäten](https://www.servicenow.com/docs/r/m4LmCVvkm6_8u3nlIuep5Q/JN0MxyMs3qPH_SOt9xgiwA); jede Otto-Aktion wird in AI Control Tower protokolliert | Die KI respektiert bestehende Berechtigungen; KI-Entscheidungen werden als solche gekennzeichnet |
| Prozesstiefe | Request, Incident, Problem, Change, Katalog und Zugriffsmanagement | Foundation deckt Incident, Request, Asset und CMDB ab; Advanced ergänzt Major Incident, Bereitschaftsdienst, Change und Problem | 19 ITIL-4-Praktiken von Haus aus |
| Über die IT hinaus | Service Delivery für IT, HR, Finanzen und Recht | HR Service Delivery und Customer Service Management als separate Produktlinien | Abteilungsportale mit eigenen SLAs; für MSPs konzipiert |
| Integrationen | Hunderte Tools; bidirektionale Synchronisation mit ServiceNow und Jira Service Management | Integration Hub zu über 200 Systemen; MCP-Server für externe KI-Tools wie Copilot Studio | API-first-Konnektoren für Identität, Monitoring, HRIS und Chat |
| Sprachen | Im geprüften Material nicht beschrieben | 24 Sprachpakete, darunter Niederländisch | Oberfläche in 15 Sprachen; automatische Übersetzung von Notizen in über 57 |

Die Hersteller sind durchgehend alphabetisch aufgeführt, und „nicht beschrieben“ bedeutet, dass die Funktion im geprüften Material nicht erwähnt wurde, nicht, dass sie fehlt.

## Was die Analysten sagen

Gartner und Forrester decken beide diesen Markt ab, aber keiner der Berichte vergleicht diese drei Produkte direkt miteinander. Die nachstehenden Platzierungen entsprechen den Veröffentlichungen bzw. den Ankündigungen der Hersteller; eine Platzierung beschreibt die Position eines Herstellers in einer Studie, nicht die Eignung für Ihre Organisation. Gartner und Forrester sprechen keine Empfehlung für einzelne Hersteller aus.

| Bericht | Was öffentliche Quellen zeigen |
| --- | --- |
| [Gartner Magic Quadrant for IT Service Management Platforms, 27. Juli 2026](https://www.gartner.com/en/documents/8168829) (16 Hersteller) | [ServiceNow hat eine Platzierung als Leader angekündigt](https://www.servicenow.com/workflow/news/magic-quadrant-leader-itsm-why-that-matters.html). [Xurrent gibt an, Niche Player zu sein](https://www.xurrent.com/whitepapers/taking-your-multi-vendor-ecosystem-to-the-next-generation), erstmals aufgenommen. Serval: in den geprüften Quellen nicht aufgeführt |
| [Gartner Magic Quadrant for AI Applications in ITSM](https://www.gartner.com/en/documents/8270821), Ausgaben 2025 und 2026 | [ServiceNow gibt an, in der Ausgabe 2026 Leader zu sein](https://www.servicenow.com/lpayr/gartner-magic-quadrant-ai-applications-itsm.html) und [2025 der einzige Leader](https://www.servicenow.com/blogs/2025/leader-ai-applications-itsm). Serval und Xurrent: in den geprüften Quellen nicht beschrieben |
| [Forrester Wave: Enterprise Service Management Platforms, Q4 2025](https://www.forrester.com/report/the-forrester-wave-tm-enterprise-service-management-platforms-q4-2025/RES187842) (15 Anbieter) | Platzierungen der drei Plattformen: in den geprüften Quellen nicht beschrieben |

Zwei Dinge sollten Sie beim Lesen im Hinterkopf behalten. Serval wurde 2024 gegründet und ist jünger als die beiden anderen, was erklären könnte, warum die Analystenabdeckung bislang begrenzt ist. Und die vollständigen Berichte sind nur mit Abonnement zugänglich, sodass sich dieser Abschnitt auf Abstracts und Herstellerankündigungen stützt: Lesen Sie die Berichte selbst, bevor Sie sich auf eine Platzierung verlassen.

## Was es kostet

Keiner der drei veröffentlicht eine vollständige Preisliste für sein Service-Management-Produkt, sodass sich die tatsächlichen Kosten anhand öffentlicher Quellen nicht vergleichen lassen. Vergleichbar ist die Lizenzgrundlage.

- **Serval:** [Die Preisgestaltung erfolgt über einen begleiteten Piloten, abgestimmt auf die Nutzung](https://expertinsights.com/it-management/serval-par). Der Pilot umfasst vier Phasen mit einem dedizierten Deployment Engineer.
- **ServiceNow:** [Angebot auf Anfrage](https://www.servicenow.com/uk/products/itsm/pricing.html). ITSM wird als Foundation, Advanced und Prime verkauft. Die KI-Nutzung wird in Assist-Einheiten abgerechnet: [Headless-Aktionen über den MCP-Server belasten dieselbe Assist-Währung wie Now Assist und AI Agents](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-opens-its-full-system-of-action-to-every-AI-Agent-in-the-enterprise/default.aspx).
- **Xurrent:** [Abrechnung pro Specialist-Nutzer, detaillierte Preise auf Anfrage](https://www.xurrent.com/pricing). Der Hersteller gibt an, dass [KI inklusive ist, ohne erforderliche Add-ons und ohne langfristigen Vertrag](https://www.xurrent.com/lp/lp-itsm-platform).

Entscheidend ist, wie jeder Hersteller die KI-Nutzung bei wachsendem Volumen berechnet. Keine öffentliche Quelle, die ich gefunden habe, beschreibt Preise pro KI-Einheit für Serval oder Xurrent.

## Die Wahl zwischen den dreien

Die richtige Plattform hängt von der Organisation ab. Diese Tabelle zeigt, wann welcher Ansatz tendenziell passt und was Sie bei einer Evaluierung prüfen sollten.

| Plattform | Passt oft, wenn | Prüfenswert |
| --- | --- | --- |
| Serval | Die Anfragevolumen hoch und repetitiv sind und das Team damit zufrieden ist, generierte Workflows vor der Freigabe zu prüfen; es kann auch auf ein bestehendes ITSM aufsetzen | Tiefe der Abdeckung von Change, Problem und CMDB für Ihre Prozesse; Sprachunterstützung; Preisgestaltung über einen Piloten |
| ServiceNow | IT-, HR- und Kunden-Workflows ein gemeinsames Datenmodell nutzen sollen oder ServiceNow bereits im Einsatz ist | Welche Stufe und welches KI-Kontingent Ihre Nutzung abdecken; Lizenzierung über Module hinweg; Umfang der Implementierung |
| Xurrent | Mehrere Abteilungen oder Kunden getrennte Portale und SLAs benötigen und Incident Response sowie Statusseiten in derselben Plattform liegen sollen | Preis pro Specialist-Nutzer in Ihrer Größenordnung; ob der Bedarf an Just-in-time-Zugriff abgedeckt ist |

## Über diesen Artikel

Erstellt von JAVC auf Basis öffentlicher Herstellerdokumentation, von Herstellern verfasster Seiten, unabhängiger Testberichte und Analystenveröffentlichungen. Es wurden keine praktischen Tests durchgeführt, und es wurde kein Hersteller um Input gebeten. Produkte verändern sich schnell, prüfen Sie daher vor einer Entscheidung die aktuellen Herstellerinformationen. Produkt- und Firmennamen sind Marken ihrer jeweiligen Inhaber. Korrekturen sind willkommen.

## Quellen

- [Serval Startseite](https://serval.com/) und [Dokumentation](https://docs.serval.com/sections/documentation/overview/welcome.md)
- [Expert-Insights-Testbericht zu Serval](https://expertinsights.com/it-management/serval-par)
- [Computerworld-Interview mit dem CEO von Serval](https://www.computerworld.com/?p=4216413)
- [ServiceNow ITSM-Pakete](https://www.servicenow.com/uk/products/itsm/pricing.html) und [Produktstufen](https://www.servicenow.com/docs/r/XRgEFx7nPN6ciT_BBIvnbg/YQiwIh0UNsqUGKnKcD1BQg)
- [ServiceNow Otto](https://www.servicenow.com/in/platform/otto.html) und [Otto und Moveworks in jedem Produkt](https://www.servicenow.com/community/employee-center-forum/servicenow-otto-amp-moveworks-ai-in-every-product/m-p/3544614)
- [ServiceNow: Now Assist im Virtual Agent mit Microsoft Copilot](https://www.servicenow.com/docs/r/Xh633tLbz1TiB0XwDksy6A/dQsRBM_FTLyyG5MYlyzjCg)
- [Pressemitteilung zu ServiceNow Action Fabric und MCP-Server](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-opens-its-full-system-of-action-to-every-AI-Agent-in-the-enterprise/default.aspx)
- [Xurrent ITSM-Plattformseite](https://www.xurrent.com/lp/lp-itsm-platform), [Preise](https://www.xurrent.com/pricing) und [KI-Funktionen und Sicherheit](https://www.xurrent.com/de/blog/xurrent-ai-capabilities-features-security)
- [Gartner: Magic Quadrant for ITSM Platforms (Abstract)](https://www.gartner.com/en/documents/8168829) und [AI Applications in ITSM (Abstract)](https://www.gartner.com/en/documents/8270821)
- [Forrester Wave: Enterprise Service Management Platforms, Q4 2025](https://www.forrester.com/report/the-forrester-wave-tm-enterprise-service-management-platforms-q4-2025/RES187842)
- [ServiceNow-Ankündigung: Leader im ITSM Magic Quadrant 2026](https://www.servicenow.com/workflow/news/magic-quadrant-leader-itsm-why-that-matters.html)
- [Xurrent: Anerkennung durch Gartner](https://www.xurrent.com/whitepapers/taking-your-multi-vendor-ecosystem-to-the-next-generation)
