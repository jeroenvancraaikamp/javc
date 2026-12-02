---
title: 'Three Ways to Put AI in a Service Desk: Serval, ServiceNow and Xurrent'
date: 2026-12-02
categories:
  - AI4IT
  - IT4ESM
  - ITIL
excerpt: ServiceNow, Serval and Xurrent all promise an AI-powered service desk, but they start from different places and put the AI in different spots. A neutral comparison of features, architecture and technology, based only on public vendor information and analyst publications.
image: /Three AI approaches for service desks.png
readingTime: 6
popular: false
draft: false
lang: en
linkedin: ''
---

ServiceNow, Serval and Xurrent all promise an AI-powered service desk, but they start from different places and put the AI in different spots. This article compares them on features, architecture and technology, using only public information: vendor documentation, independent reviews and analyst publications. No vendor was asked for input and no hands-on testing was done.

## Three different starting points

The three platforms were designed around different ideas, and that shapes where each is strongest. This is not a ranking: the right choice depends on your size, processes, existing tools and budget.

- **Serval** is an [AI-native help desk with access management and automation](https://serval.com/), founded in 2024 and based in San Francisco. Its core idea is to automate request resolution end to end, with people handling the exceptions.
- **ServiceNow** is an established enterprise platform that [brings AI, data, workflows and security together on one data model](https://www.servicenow.com/docs/r/platform-administration/how-now-platform-works.html). AI [moves from assisting to agentic to autonomous across the Foundation, Advanced and Prime licence tiers](https://www.servicenow.com/docs/r/XRgEFx7nPN6ciT_BBIvnbg/YQiwIh0UNsqUGKnKcD1BQg).
- **Xurrent**, formerly 4me, offers [ITSM, enterprise service management and incident management on one platform, with AI included](https://www.xurrent.com/lp/lp-itsm-platform). Its idea is to configure a full ITIL platform quickly, with AI in every tier.

## Where each platform puts the AI

The three platforms place AI at different points: behind published workflows, across a single data model with governance tools, or inside a configurable process platform.

<figure>
  <img src="/images/three-ways-ai-service-desk.svg" alt="Diagram with three columns, Serval, ServiceNow and Xurrent. Each column runs from channels, through the AI layer that talks to employees, to workflows, data and integrations." />
  <figcaption>Three ways of placing AI in a service management platform. The highlighted box in each column is the AI that talks to employees.</figcaption>
</figure>

Read each column top down: a request enters through a channel, an AI layer handles it, and the platform acts. In Serval, admins and the Catalyst agent feed the published-workflow layer, and a person publishes before the help desk agent can use anything. Serval can run as cloud, hybrid (a worker in your network) or single-tenant in your own AWS account. ServiceNow runs a multi-instance cloud, with a dedicated instance and database per customer and data residency options. The Xurrent material reviewed describes cloud SaaS.

## Where they differ in practice

All three cover the core service desk and run AI on large language models. They differ in how AI actions are controlled, how access is licensed and what ships in one product.

| Area | Serval | ServiceNow | Xurrent |
| --- | --- | --- | --- |
| AI front door | Help Desk Agent resolves requests in chat and email by calling published workflows | [Otto](https://www.servicenow.com/in/platform/otto.html) combines Now Assist, Moveworks and AI Experience; Virtual Agent also reachable from [Teams and Copilot](https://www.servicenow.com/docs/r/Xh633tLbz1TiB0XwDksy6A/dQsRBM_FTLyyG5MYlyzjCg) | Sera AI virtual agent classifies, routes, summarises and suggests knowledge |
| Automation authoring | Catalyst drafts workflows, forms and dashboards from natural language or ticket history | AI Agent Studio: configure prebuilt agents in Foundation and Advanced, build new ones from natural language in Prime | Automation Builder drafts workflows from plain-language descriptions |
| Control of AI actions | [Agent can only call workflows admins already published](https://www.computerworld.com/?p=4216413) | [Agents run under access control lists and user identities](https://www.servicenow.com/docs/r/m4LmCVvkm6_8u3nlIuep5Q/JN0MxyMs3qPH_SOt9xgiwA); every Otto action logged in AI Control Tower | AI respects existing permissions; AI decisions are labelled as AI |
| Process depth | Request, incident, problem, change, catalog and access management | Foundation covers incident, request, asset and CMDB; Advanced adds major incident, on-call, change and problem | 19 ITIL 4 practices out of the box |
| Beyond IT | IT, HR, finance and legal service delivery | HR Service Delivery and Customer Service Management as separate product lines | Departmental portals with their own SLAs; built for MSPs |
| Integrations | Hundreds of tools; two-way sync with ServiceNow and Jira Service Management | Integration Hub to 200+ systems; MCP server for external AI tools such as Copilot Studio | API-first connectors for identity, monitoring, HRIS and chat |
| Languages | Not described in the material reviewed | 24 language packs, including Dutch | UI in 15 languages; auto-translation of notes in over 57 |

Vendors are listed alphabetically throughout, and "not described" means the capability was not mentioned in the material reviewed, not that it is missing.

## What the analysts say

Gartner and Forrester both cover this market, but neither report compares these three products head to head. Placements below are as published or as announced by the vendors, and a placement describes a vendor's position in one study, not its suitability for your organisation. Gartner and Forrester do not endorse any vendor.

| Report | What public sources show |
| --- | --- |
| [Gartner Magic Quadrant for IT Service Management Platforms, 27 July 2026](https://www.gartner.com/en/documents/8168829) (16 vendors) | [ServiceNow announced a Leader placement](https://www.servicenow.com/workflow/news/magic-quadrant-leader-itsm-why-that-matters.html). [Xurrent states it is a Niche Player](https://www.xurrent.com/whitepapers/taking-your-multi-vendor-ecosystem-to-the-next-generation), its first inclusion. Serval: not listed in the sources reviewed |
| [Gartner Magic Quadrant for AI Applications in ITSM](https://www.gartner.com/en/documents/8270821), 2025 and 2026 editions | [ServiceNow states it is a Leader in the 2026 edition](https://www.servicenow.com/lpayr/gartner-magic-quadrant-ai-applications-itsm.html) and [the only Leader in 2025](https://www.servicenow.com/blogs/2025/leader-ai-applications-itsm). Serval and Xurrent: not described in the sources reviewed |
| [Forrester Wave: Enterprise Service Management Platforms, Q4 2025](https://www.forrester.com/report/the-forrester-wave-tm-enterprise-service-management-platforms-q4-2025/RES187842) (15 providers) | Placements of the three platforms: not described in the sources reviewed |

Two things are worth keeping in mind when reading these. Serval was founded in 2024 and is newer than the other two, which may explain why analyst coverage of it is limited so far. And the full reports sit behind subscriptions, so this section relies on abstracts and vendor announcements: read the reports themselves before relying on a placement.

## What it costs

None of the three publishes a full price list for its service management product, so actual costs cannot be compared from public sources. What can be compared is the licence basis.

- **Serval:** [pricing is set through a guided pilot, scoped to usage](https://expertinsights.com/it-management/serval-par). The pilot has four phases with a dedicated deployment engineer.
- **ServiceNow:** [quoted on request](https://www.servicenow.com/uk/products/itsm/pricing.html). ITSM is sold as Foundation, Advanced and Prime. AI usage is metered in Assist units: [headless actions through the MCP server draw on the same Assist currency as Now Assist and AI Agents](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-opens-its-full-system-of-action-to-every-AI-Agent-in-the-enterprise/default.aspx).
- **Xurrent:** [priced per specialist user, with detailed pricing on request](https://www.xurrent.com/pricing). The vendor states that [AI is included, with no required add-ons and no long-term contract](https://www.xurrent.com/lp/lp-itsm-platform).

How each vendor charges for AI usage as it grows is the item to watch. No public source I found describes per-unit AI prices for Serval or Xurrent.

## Choosing between them

The right platform depends on the organisation. This table shows when each approach tends to fit and what to check during an evaluation.

| Platform | Often a fit when | Worth checking |
| --- | --- | --- |
| Serval | Request volumes are high and repetitive, and the team is comfortable reviewing generated workflows before release; it can also sit on top of an existing ITSM | Depth of change, problem and CMDB coverage for your processes; language support; pricing through a pilot |
| ServiceNow | IT, HR and customer workflows should share one data model, or ServiceNow is already in use | Which tier and AI allowance cover your usage; licensing across modules; implementation scope |
| Xurrent | Several departments or customers need separate portals and SLAs, and incident response and status pages should sit in the same platform | Pricing per specialist user at your size; whether just-in-time access needs are covered |

## About this article

Prepared by JAVC from public vendor documentation, vendor-authored pages, independent reviews and analyst publications. No hands-on testing was done and no vendor was asked for input. Products change quickly, so check current vendor information before deciding. Product and company names are trademarks of their respective owners. Corrections are welcome.

## Sources

- [Serval home page](https://serval.com/) and [documentation](https://docs.serval.com/sections/documentation/overview/welcome.md)
- [Expert Insights review of Serval](https://expertinsights.com/it-management/serval-par)
- [Computerworld interview with Serval's CEO](https://www.computerworld.com/?p=4216413)
- [ServiceNow ITSM packages](https://www.servicenow.com/uk/products/itsm/pricing.html) and [product tiers](https://www.servicenow.com/docs/r/XRgEFx7nPN6ciT_BBIvnbg/YQiwIh0UNsqUGKnKcD1BQg)
- [ServiceNow Otto](https://www.servicenow.com/in/platform/otto.html) and [Otto and Moveworks in every product](https://www.servicenow.com/community/employee-center-forum/servicenow-otto-amp-moveworks-ai-in-every-product/m-p/3544614)
- [ServiceNow: Now Assist in Virtual Agent with Microsoft Copilot](https://www.servicenow.com/docs/r/Xh633tLbz1TiB0XwDksy6A/dQsRBM_FTLyyG5MYlyzjCg)
- [ServiceNow Action Fabric and MCP server press release](https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-opens-its-full-system-of-action-to-every-AI-Agent-in-the-enterprise/default.aspx)
- [Xurrent ITSM platform page](https://www.xurrent.com/lp/lp-itsm-platform), [pricing](https://www.xurrent.com/pricing) and [AI features and security](https://www.xurrent.com/de/blog/xurrent-ai-capabilities-features-security)
- [Gartner: Magic Quadrant for ITSM Platforms (abstract)](https://www.gartner.com/en/documents/8168829) and [AI Applications in ITSM (abstract)](https://www.gartner.com/en/documents/8270821)
- [Forrester Wave: Enterprise Service Management Platforms, Q4 2025](https://www.forrester.com/report/the-forrester-wave-tm-enterprise-service-management-platforms-q4-2025/RES187842)
- [ServiceNow announcement: Leader in the 2026 ITSM Magic Quadrant](https://www.servicenow.com/workflow/news/magic-quadrant-leader-itsm-why-that-matters.html)
- [Xurrent: Gartner recognition](https://www.xurrent.com/whitepapers/taking-your-multi-vendor-ecosystem-to-the-next-generation)
