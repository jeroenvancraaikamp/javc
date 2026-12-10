---
title: "ServiceNow Foundation, Advanced and Prime: what is in each tier, per product"
date: 2026-12-10
categories:
  - ServiceNow
excerpt: "In April 2026 ServiceNow replaced its five legacy packages with Foundation, Advanced and Prime. This overview shows, product by product, which modules sit in which tier."
readingTime: 5
popular: false
draft: false
---

On 9 April 2026 ServiceNow replaced its five legacy packages (Standard, Pro, Pro Plus, Enterprise and Enterprise Plus) with three AI-native tiers: **Foundation**, **Advanced** and **Prime**. Legacy SKUs reportedly went end-of-sale on 1 July 2026, so every renewal quoted since then is written on the new tiers. Contracts that are still mid-term keep their legacy SKUs until renewal.

## What every tier has in common

- Now Assist, the Moveworks layer (EmployeeWorks), Workflow Data Fabric (basic) and AI Control Tower are bundled into every tier instead of being sold as add-ons.
- Virtual Agent conversations are unlimited.
- AI usage is metered in "assists", and each tier has its own assist allocation.
- RaptorDB Standard is included in every tier.

## How the tiers differ in general

| Tier | AI model | In short |
|---|---|---|
| Foundation | Assisted | AI skills and routine AI agents, configured out of the box |
| Advanced | Agentic | Agentic workflows that take over whole workflow steps next to your people |
| Prime | Autonomous | AI specialists, plus the right to build your own custom AI skills and agents |

Not every product has all three tiers. ITOM, CSM, SPM, SAM and FSM have no Foundation tier, so customers who used to be on Standard or Pro for those products start at Advanced.

## Modules per product and tier

Each cell lists only what that tier **adds**. Every tier also includes everything in the tier to its left. A dash means the product has no such tier.

| Product | Foundation | Advanced | Prime |
|---|---|---|---|
| **ITSM** | Incident Management Basic<br>Request Management<br>Asset and Cost Management<br>Virtual Agent<br>Predictive Intelligence<br>Workflow Data Fabric<br>AI Control Tower<br>Otto for ITSM Foundation<br>Moveworks Core | Major Incident and On-Call Management<br>Change Management<br>Problem Management<br>AI Voice Agents<br>Platform Analytics Advanced<br>Process Mining<br>Digital Portfolio Management<br>Walk-up (per community article) | L1 IT Service Desk AI Specialist<br>LEAP<br>AI Agent and Skill Creation<br>Digital Product Release<br>DevOps Change Velocity |
| **ITOM** | — | Discovery<br>Service Mapping<br>Certificate Inventory and Management<br>AI Agent Topology Mapping<br>Now Assist for ITOM (Advanced)<br>API Insights<br>LEAP<br>Cloud Account Management | AI Specialists<br>Event Management<br>Metric Intelligence<br>Health Log Analytics<br>Now Assist for ITOM (Prime)<br>Service Observability<br>Service Reliability Management<br>Synthetic Monitoring |
| **CSM** | — | Agentic Workflows for Customer Service<br>Otto<br>Customer and Partner Portals<br>Case Management and Playbooks<br>CSM Configurable Workspace<br>Advanced Work Assignment<br>Partner and Outsourced Provider Management<br>CRM Foundation | AI Specialists<br>Workforce Optimization |
| **HR Service Delivery** | Otto for HRSD<br>EmployeeWorks for HR<br>Super Intelligence Control Tower<br>Case and Knowledge Management<br>Employee Center Pro<br>Virtual Agent | Employee Journey Management<br>Voice Agents for HR<br>Process Mining<br>Platform Analytics Advanced<br>Mobile Publishing<br>Universal Request Pro | L1 HR AI Specialist<br>Productivity Assistants for HR<br>Custom Skills and Agents (Now Assist) |
| **Integrated Risk Management** | Policy and Compliance Management<br>Risk Management<br>AI Risk and Compliance<br>Model Risk Management<br>Regulatory Change Management<br>Compliance Case Management<br>Audit Management<br>Use Case Accelerators | Advanced Risk Management<br>Operational Resilience<br>Continuous Authorization and Monitoring<br>Advanced Compliance Case Management<br>Advanced Audit Metrics<br>Advanced Use Case Accelerators | Risk Events and Automated Factors<br>Custom Agent and Skills Creation<br>Custom Agentic Workflows Creation |
| **Security Incident Response** | Correlation Insights<br>Incident Summarization<br>Post-Incident Analysis<br>Resolution Notes Generation<br>Wrap-Up Agents | Quality Assessments<br>Human-Supervised Incident Resolution<br>Automated Phishing Containment<br>External Security Vendor Orchestration<br>Dynamic Playbook Adaptation | Security Operations Center AI Specialist<br>Autonomous Incident Resolution |
| **Vulnerability Response** (community article) | Core application tables<br>Threat intelligence<br>Configuration compliance<br>Basic Now Assist | Vulnerability Crisis Management<br>Patch Orchestration<br>Cybersecurity Executive Dashboard | Vulnerability Solution Management |
| **Strategic Portfolio Management** | — | Portfolio Planning<br>Financial Management<br>Project Portfolio Management<br>Demand Management<br>Cost Management<br>Collaborative Work Management<br>Time Card Management<br>Otto and Platform AI Advanced | Demand Management AI Specialist<br>Strategic Planning<br>Investment Funding<br>Advanced Goals<br>Enterprise Agile Planning<br>Otto and Platform AI Prime |
| **Software Asset Management** | — | Asset Management<br>Software Spend Detection<br>Client Software Distribution for SAM<br>Otto for CMDB<br>Process Mining | Obligation Management<br>Cloud Cost Management<br>Machine Learning Normalization<br>Otto for Contract Management Pro<br>New Skills and Agents Creation<br>Contract Obligation Extraction |
| **Hardware Asset Management** | Not confirmed | Not confirmed | Not confirmed (the official page lists features without tier labels) |
| **Field Service Management** | — | AI Agents for Field Service<br>Intelligent Scheduling and Dispatch<br>Dispatcher Workspace<br>Mobile Technician and Manager Experiences<br>Planned Work Management<br>Smart Assessments<br>Parts and Inventory<br>Contractor Management | Schedule Optimization<br>Workforce Optimization |

## Things worth knowing

- **ITSM Pro customers:** Problem, Change and Major Incident now sit in Advanced rather than in the entry tier. DevOps Change Velocity, which used to be part of ITSM Pro, is now exclusive to Prime.
- **Only Prime lets you build custom AI skills and agents.** Foundation and Advanced let you configure the agents ServiceNow supplies.
- **Combined SKUs:** ESM Foundation combines ITSM Foundation with a core business suite, licensed per user. ServiceOps Advanced and Prime combine ITSM and ITOM on a shared credit model (1 credit equals 1 ITOM subscription unit, and 10 credits equal 1 ITSM fulfiller). Separate ITSM and ITOM SKUs remain available.
- **ITSM Prime add-on:** CSM Prime and Industry Prime customers can add Prime-level ITSM AI without buying a full ITSM stack.
- **Security Operations:** SIR and VR tiers are independent decisions, so mixing, for example SIR Prime with VR Advanced, is valid.
- **Pricing:** ServiceNow publishes no price list. Advisor Redress Compliance reports benchmarked deals of roughly $70 to $100 per user per month for Foundation and $160 to $200 or more for Prime. These are third-party estimates.

## Caveats

The module lists come from ServiceNow's own pricing pages, except Vulnerability Response, which comes from a ServiceNow community article. Hardware Asset Management has no confirmed tier breakdown. I did not find tier lists for TPRM, Workplace Service Delivery, Legal Service Delivery or Telecom. What you are entitled to depends on your order form, so confirm anything you rely on with your ServiceNow account team. The IRM tiers were also expanded in Q3 2026, so check the current entitlement.

## Sources

- [ServiceNow product tiers (official docs)](https://www.servicenow.com/docs/r/intelligent-experiences/ai-native-sku-overview.html)
- [ITSM pricing and packages](https://www.servicenow.com/products/itsm/pricing.html)
- [ITOM pricing and packages](https://www.servicenow.com/products/it-operations-management/pricing.html)
- [CSM pricing and packages](https://www.servicenow.com/products/customer-service-management/pricing.html)
- [HR Service Delivery pricing and packages](https://www.servicenow.com/products/hr-service-delivery/pricing.html)
- [Integrated Risk Management pricing and packages](https://www.servicenow.com/products/integrated-risk-management/pricing.html)
- [Security Incident Response pricing and packages](https://www.servicenow.com/products/security-incident-response/pricing.html)
- [Strategic Portfolio Management pricing and packages](https://www.servicenow.com/products/strategic-portfolio-management/pricing.html)
- [Software Asset Management pricing and packages](https://www.servicenow.com/products/software-asset-management/pricing.html)
- [Field Service Management pricing and packages](https://www.servicenow.com/products/field-service-management/pricing.html)
- [ITSM licensing in April 2026 (ServiceNow Community)](https://www.servicenow.com/community/itsm-articles/itsm-licensing-in-april-2026-foundation-advanced-and-prime-in/ta-p/3544380)
- [April 2026 ITOM licensing model (ServiceNow Community)](https://www.servicenow.com/community/architect-articles/navigating-the-april-2026-servicenow-itom-licensing-model/ta-p/3555121)
- [April 2026 CSM packaging redesign (ServiceNow Community)](https://www.servicenow.com/community/architect-articles/april-2026-servicenow-csm-license-packaging-redesign-what/ta-p/3562359)
- [SecOps 2026 packaging guide (ServiceNow Community)](https://www.servicenow.com/community/secops-articles/servicenow-secops-2026-packaging-guide-for-cisos/ta-p/3568678)
- [ServiceNow ITSM pricing in 2026 (Redress Compliance)](https://redresscompliance.com/servicenow-itsm-pricing-2026)
