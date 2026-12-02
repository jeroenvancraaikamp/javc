---
title: "Trois façons d'intégrer l'IA dans un service desk : Serval, ServiceNow et Xurrent"
excerpt: "ServiceNow, Serval et Xurrent promettent tous un service desk doté d'IA, mais ils partent de points de départ différents et placent l'IA à des endroits différents. Une comparaison neutre des fonctionnalités, de l'architecture et de la technologie, fondée uniquement sur les informations publiques des éditeurs et sur les publications d'analystes."
source: "e27c59bafd4defa4"
---

ServiceNow, Serval et Xurrent promettent tous un service desk doté d'IA, mais ils partent de points de départ différents et placent l'IA à des endroits différents. Cet article les compare sur les fonctionnalités, l'architecture et la technologie, en s'appuyant uniquement sur des informations publiques : documentation des éditeurs, avis indépendants et publications d'analystes. Aucun éditeur n'a été sollicité et aucun test pratique n'a été réalisé.

## Trois points de départ différents

Les trois plateformes ont été conçues autour d'idées différentes, ce qui détermine les domaines où chacune est la plus forte. Il ne s'agit pas d'un classement : le bon choix dépend de votre taille, de vos processus, de vos outils existants et de votre budget.

- **Serval** est un [help desk natif IA avec gestion des accès et automatisation](https://serval.com/), fondé en 2024 et basé à San Francisco. Son idée centrale : automatiser la résolution des demandes de bout en bout, les personnes ne traitant que les exceptions.
- **ServiceNow** est une plateforme d'entreprise établie qui [réunit l'IA, les données, les workflows et la sécurité sur un modèle de données unique](https://www.servicenow.com/docs/r/platform-administration/how-now-platform-works.html). L'IA [passe de l'assistance à l'agentique puis à l'autonome au fil des niveaux de licence Foundation, Advanced et Prime](https://www.servicenow.com/docs/r/XRgEFx7nPN6ciT_BBIvnbg/YQiwIh0UNsqUGKnKcD1BQg).
- **Xurrent**, anciennement 4me, propose [l'ITSM, l'enterprise service management et la gestion des incidents sur une seule plateforme, IA incluse](https://www.xurrent.com/lp/lp-itsm-platform). Son idée : configurer rapidement une plateforme ITIL complète, avec l'IA dans chaque niveau.

## Où chaque plateforme place l'IA

Les trois plateformes placent l'IA à des endroits différents : derrière des workflows publiés, sur un modèle de données unique avec des outils de gouvernance, ou au sein d'une plateforme de processus configurable.

<figure>
  <img src="/images/three-ways-ai-service-desk.svg" alt="Schéma de trois colonnes, Serval, ServiceNow et Xurrent. Chaque colonne va des canaux, en passant par la couche d'IA qui dialogue avec les collaborateurs, jusqu'aux workflows, aux données et aux intégrations." />
  <figcaption>Trois façons de placer l'IA dans une plateforme de service management. L'encadré mis en évidence dans chaque colonne est l'IA qui dialogue avec les collaborateurs.</figcaption>
</figure>

Lisez chaque colonne de haut en bas : une demande arrive par un canal, une couche d'IA la traite, et la plateforme agit. Chez Serval, les administrateurs et l'agent Catalyst alimentent la couche des workflows publiés, et une personne doit publier avant que l'agent du help desk puisse utiliser quoi que ce soit. Serval peut fonctionner en cloud, en hybride (un worker dans votre réseau) ou en single-tenant dans votre propre compte AWS. ServiceNow fonctionne sur un cloud multi-instance, avec une instance et une base de données dédiées par client et des options de résidence des données. La documentation Xurrent examinée décrit un SaaS en cloud.

## Les différences en pratique

Les trois couvrent le service desk de base et font fonctionner l'IA sur des grands modèles de langage. Ils diffèrent par la façon de contrôler les actions de l'IA, le mode de licence des accès et ce qui est livré dans un seul produit.

| Domaine | Serval | ServiceNow | Xurrent |
| --- | --- | --- | --- |
| Porte d'entrée IA | Help Desk Agent résout les demandes par chat et e-mail en appelant des workflows publiés | [Otto](https://www.servicenow.com/in/platform/otto.html) combine Now Assist, Moveworks et AI Experience ; Virtual Agent est aussi accessible depuis [Teams et Copilot](https://www.servicenow.com/docs/r/Xh633tLbz1TiB0XwDksy6A/dQsRBM_FTLyyG5MYlyzjCg) | L'agent virtuel Sera AI classe, achemine, résume et suggère des articles de connaissance |
| Création d'automatisations | Catalyst rédige des workflows, formulaires et tableaux de bord à partir du langage naturel ou de l'historique des tickets | AI Agent Studio : configuration d'agents préconçus dans Foundation et Advanced, création de nouveaux agents en langage naturel dans Prime | Automation Builder rédige des workflows à partir de descriptions en langage courant |
| Contrôle des actions de l'IA | [L'agent ne peut appeler que les workflows déjà publiés par les administrateurs](https://www.computerworld.com/?p=4216413) | [Les agents s'exécutent sous des listes de contrôle d'accès et des identités d'utilisateur](https://www.servicenow.com/docs/r/m4LmCVvkm6_8u3nlIuep5Q/JN0MxyMs3qPH_SOt9xgiwA) ; chaque action d'Otto est journalisée dans AI Control Tower | L'IA respecte les permissions existantes ; les décisions de l'IA sont signalées comme telles |
| Profondeur des processus | Gestion des demandes, incidents, problèmes, changements, du catalogue et des accès | Foundation couvre incidents, demandes, actifs et CMDB ; Advanced ajoute incident majeur, astreinte, changements et problèmes | 19 pratiques ITIL 4 prêtes à l'emploi |
| Au-delà de l'IT | Prestation de services IT, RH, finance et juridique | HR Service Delivery et Customer Service Management comme gammes de produits distinctes | Portails départementaux avec leurs propres SLA ; conçu pour les MSP |
| Intégrations | Des centaines d'outils ; synchronisation bidirectionnelle avec ServiceNow et Jira Service Management | Integration Hub vers plus de 200 systèmes ; serveur MCP pour les outils d'IA externes comme Copilot Studio | Connecteurs API-first pour l'identité, la supervision, le SIRH et le chat |
| Langues | Non décrit dans la documentation examinée | 24 packs de langue, dont le néerlandais | Interface en 15 langues ; traduction automatique des notes dans plus de 57 |

Les éditeurs sont listés par ordre alphabétique tout au long de l'article, et « non décrit » signifie que la fonctionnalité n'est pas mentionnée dans la documentation examinée, et non qu'elle est absente.

## Ce que disent les analystes

Gartner et Forrester couvrent tous deux ce marché, mais aucun rapport ne compare directement ces trois produits. Les positionnements ci-dessous sont ceux publiés ou annoncés par les éditeurs, et un positionnement décrit la place d'un éditeur dans une étude donnée, non son adéquation à votre organisation. Gartner et Forrester ne recommandent aucun éditeur.

| Rapport | Ce que montrent les sources publiques |
| --- | --- |
| [Gartner Magic Quadrant for IT Service Management Platforms, 27 juillet 2026](https://www.gartner.com/en/documents/8168829) (16 éditeurs) | [ServiceNow a annoncé un positionnement de Leader](https://www.servicenow.com/workflow/news/magic-quadrant-leader-itsm-why-that-matters.html). [Xurrent indique être Niche Player](https://www.xurrent.com/whitepapers/taking-your-multi-vendor-ecosystem-to-the-next-generation), pour sa première inclusion. Serval : non mentionné dans les sources examinées |
| [Gartner Magic Quadrant for AI Applications in ITSM](https://www.gartner.com/en/documents/8270821), éditions 2025 et 2026 | [ServiceNow indique être Leader dans l'édition 2026](https://www.servicenow.com/lpayr/gartner-magic-quadrant-ai-applications-itsm.html) et [seul Leader en 2025](https://www.servicenow.com/blogs/2025/leader-ai-applications-itsm). Serval et Xurrent : non décrits dans les sources examinées |
| [Forrester Wave: Enterprise Service Management Platforms, T4 2025](https://www.forrester.com/report/the-forrester-wave-tm-enterprise-service-management-platforms-q4-2025/RES187842) (15 fournisseurs) | Positionnement des trois plateformes : non décrit dans les sources examinées |

Deux points sont à garder à l'esprit à la lecture. Serval a été fondé en 2024 et est plus récent que les deux autres, ce qui peut expliquer que la couverture par les analystes soit pour l'instant limitée. Par ailleurs, les rapports complets sont réservés aux abonnés ; cette section s'appuie donc sur des résumés et des annonces d'éditeurs : lisez les rapports eux-mêmes avant de vous fier à un positionnement.

## Ce que cela coûte

Aucun des trois ne publie de grille tarifaire complète pour son produit de service management ; les coûts réels ne peuvent donc pas être comparés à partir de sources publiques. Ce que l'on peut comparer, c'est la base de licence.

- **Serval :** [la tarification est définie dans le cadre d'un pilote guidé, dimensionné selon l'usage](https://expertinsights.com/it-management/serval-par). Le pilote comporte quatre phases avec un ingénieur de déploiement dédié.
- **ServiceNow :** [tarif sur demande](https://www.servicenow.com/uk/products/itsm/pricing.html). L'ITSM est vendu en Foundation, Advanced et Prime. L'usage de l'IA est mesuré en unités Assist : [les actions headless via le serveur MCP puisent dans la même monnaie Assist que Now Assist et les AI Agents](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-opens-its-full-system-of-action-to-every-AI-Agent-in-the-enterprise/default.aspx).
- **Xurrent :** [tarification par utilisateur spécialiste, avec le détail des prix sur demande](https://www.xurrent.com/pricing). L'éditeur indique que [l'IA est incluse, sans module complémentaire obligatoire ni contrat de longue durée](https://www.xurrent.com/lp/lp-itsm-platform).

La façon dont chaque éditeur facture l'usage de l'IA à mesure qu'il augmente est le point à surveiller. Aucune source publique que j'ai trouvée ne décrit de prix unitaires de l'IA pour Serval ou Xurrent.

## Choisir entre eux

La bonne plateforme dépend de l'organisation. Ce tableau indique dans quels cas chaque approche convient souvent et ce qu'il faut vérifier pendant l'évaluation.

| Plateforme | Convient souvent quand | À vérifier |
| --- | --- | --- |
| Serval | Les volumes de demandes sont élevés et répétitifs, et l'équipe est à l'aise pour relire les workflows générés avant leur mise en production ; peut aussi se placer au-dessus d'un ITSM existant | Profondeur de la couverture des changements, des problèmes et de la CMDB pour vos processus ; prise en charge des langues ; tarification via un pilote |
| ServiceNow | Les workflows IT, RH et client doivent partager un modèle de données unique, ou ServiceNow est déjà utilisé | Quel niveau et quel volume d'IA couvrent votre usage ; licences entre modules ; périmètre de mise en œuvre |
| Xurrent | Plusieurs départements ou clients ont besoin de portails et de SLA distincts, et la réponse aux incidents et les pages de statut doivent se trouver dans la même plateforme | Tarification par utilisateur spécialiste à votre taille ; couverture éventuelle des besoins d'accès just-in-time |

## À propos de cet article

Rédigé par JAVC à partir de la documentation publique des éditeurs, de pages rédigées par les éditeurs, d'avis indépendants et de publications d'analystes. Aucun test pratique n'a été réalisé et aucun éditeur n'a été sollicité. Les produits évoluent vite : vérifiez les informations actuelles des éditeurs avant de décider. Les noms de produits et d'entreprises sont des marques de leurs propriétaires respectifs. Les corrections sont les bienvenues.

## Sources

- [Page d'accueil de Serval](https://serval.com/) et [documentation](https://docs.serval.com/sections/documentation/overview/welcome.md)
- [Avis d'Expert Insights sur Serval](https://expertinsights.com/it-management/serval-par)
- [Interview du CEO de Serval par Computerworld](https://www.computerworld.com/?p=4216413)
- [Offres ITSM de ServiceNow](https://www.servicenow.com/uk/products/itsm/pricing.html) et [niveaux de produit](https://www.servicenow.com/docs/r/XRgEFx7nPN6ciT_BBIvnbg/YQiwIh0UNsqUGKnKcD1BQg)
- [ServiceNow Otto](https://www.servicenow.com/in/platform/otto.html) et [Otto et Moveworks dans chaque produit](https://www.servicenow.com/community/employee-center-forum/servicenow-otto-amp-moveworks-ai-in-every-product/m-p/3544614)
- [ServiceNow : Now Assist dans Virtual Agent avec Microsoft Copilot](https://www.servicenow.com/docs/r/Xh633tLbz1TiB0XwDksy6A/dQsRBM_FTLyyG5MYlyzjCg)
- [Communiqué de presse ServiceNow sur Action Fabric et le serveur MCP](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-opens-its-full-system-of-action-to-every-AI-Agent-in-the-enterprise/default.aspx)
- [Page de la plateforme ITSM de Xurrent](https://www.xurrent.com/lp/lp-itsm-platform), [tarifs](https://www.xurrent.com/pricing) et [fonctionnalités d'IA et sécurité](https://www.xurrent.com/de/blog/xurrent-ai-capabilities-features-security)
- [Gartner : Magic Quadrant for ITSM Platforms (résumé)](https://www.gartner.com/en/documents/8168829) et [AI Applications in ITSM (résumé)](https://www.gartner.com/en/documents/8270821)
- [Forrester Wave: Enterprise Service Management Platforms, T4 2025](https://www.forrester.com/report/the-forrester-wave-tm-enterprise-service-management-platforms-q4-2025/RES187842)
- [Annonce de ServiceNow : Leader du Magic Quadrant ITSM 2026](https://www.servicenow.com/workflow/news/magic-quadrant-leader-itsm-why-that-matters.html)
- [Xurrent : reconnaissance par Gartner](https://www.xurrent.com/whitepapers/taking-your-multi-vendor-ecosystem-to-the-next-generation)
