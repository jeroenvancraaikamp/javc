---
title: Why Enterprise AI Platforms Cost So Much and Deliver So Little
date: 2026-12-16T20:30
categories:
  - AI4IT
  - IT4ESM
excerpt: Buying an AI platform is the easy part. Turning AI into a lower operating budget is a different story. In my experience the problem is rarely the technology itself, but the way organizations buy, implement, govern and pay for it.
image: /Enterprise AI Cost Challenge.png
readingTime: 8
popular: false
draft: false
lang: en
linkedin: ''
---

**In short:** Most large organizations now spend serious money on AI: licenses, tokens, cloud, data platforms, integrations and implementation partners. Yet few of them can show a matching drop in operating costs. In my view the technology is not the main problem. The problem is that AI is bought before the business problem is defined, is added on top of an already expensive IT landscape, and nobody is made responsible for actually taking cost out. AI should lower the cost of doing business, not become another cost of doing business.

_Disclosure: I am an independent ServiceNow consultant. The figures in the example below are made up for illustration. This article reflects my own view._

## 1. The AI platform is bought before the problem is known

Many AI initiatives start with a technology decision instead of a business objective. The board decides the company needs an AI platform, a vendor is selected, a program is set up, and only then are employees asked to come up with use cases.

That is a business case upside down. Instead of asking which problems AI can solve at a reasonable cost, the organization goes looking for problems that justify the AI it has already bought. The result: lots of demos, pilots and proofs of concept, and very little change in business performance.

## 2. The license is only the entrance fee

What the vendor puts on the table is rarely the full cost of running AI in a large enterprise. The real total cost of ownership includes:

- Platform subscriptions and AI-specific licenses.
- Token consumption and model inference.
- Cloud compute, storage and networking.
- Cleaning, classifying and enriching data.
- Integrations with existing enterprise applications.
- Implementation partners and external consultants.
- Security, privacy and compliance.
- Testing, monitoring and maintaining the models.
- Organizational change and training.
- People who supervise the AI and handle the exceptions.

The platform itself may be only a small part of the bill. And unlike traditional software with a fixed subscription, AI services are often paid per use. Every request, automated task and agent action can cost money. So the more successful your adoption, the higher your operating costs can become. I wrote earlier about agreeing a ceiling on token consumption in [If AI-Native Service Management Is So Much Cheaper, Why Isn't Every Enterprise Switching?](https://javc.nl/if-ai-native-is-so-much-cheaper-why-isnt-everyone-switching/)

## 3. AI is added on top, not instead

Most enterprises already run a complex landscape of ERP, CRM, ITSM, HR, finance and security applications. AI is usually not replacing any of that. It is added as an extra layer:

| The enterprise AI cost stack (top to bottom) |
| --- |
| AI governance, monitoring and supervision |
| AI agents, models and token consumption |
| AI platforms and orchestration |
| Data platforms and integration services |
| Existing enterprise applications |
| Existing infrastructure and operations teams |

_A concept, not a cost breakdown._

The organization keeps paying for its applications, infrastructure, support teams and outsourcing contracts, and on top of that pays for a new AI ecosystem. Unless AI lets you retire applications, reduce manual work or cancel existing spend, it simply becomes another cost center. AI is then not replacing the cost of doing business. It is adding to it.

## 4. Poor data turns AI into an expensive guessing machine

AI depends on the quality and availability of your data. Many organizations still struggle with unclear data ownership, inconsistent classifications, outdated documentation, incomplete CMDBs and conflicting sources.

- An AI agent cannot assess the impact of a change if nobody knows which applications depend on which infrastructure.
- It cannot resolve a customer request if the contractual commitments are not registered properly.
- It cannot judge compliance if policies, controls, owners and evidence live in disconnected systems.

AI does not remove the need for good information management. It makes the lack of it painfully visible. Organizations that neglected their CMDB and CSDM for years will find that AI first requires a solid investment in good old data management.

## 5. Helping a person is not the same as doing the work

There is a big economic difference between AI that assists an employee and AI that performs the task itself.

| AI-assisted work | AI-performed work |
| --- | --- |
| Drafts an email | Resolves a customer request |
| Summarizes an incident | Diagnoses and resolves an incident |
| Suggests a change | Executes an authorized change |
| Generates a report | Detects and fixes deviations |
| Recommends an action | Performs an authorized action |
| May save employee time | May remove operational workload |

If an employee finishes a task in 20 minutes instead of 30, they are more productive. But unless the organization turns those ten minutes into more output, fewer people or less external spend, the financial benefit stays on paper.

This matters a lot in Enterprise Service Management. The real money is not in helping service desk agents work faster, but in reducing the number of tickets that need a human at all. I compared how three vendors approach this in [Three Ways to Put AI in a Service Desk](https://javc.nl/three-ways-to-put-ai-in-a-service-desk/).

## 6. Not every task needs AI

Traditional automation is predictable. Once a workflow is built, it can run thousands of times at almost no extra cost. Generative and agentic AI work differently: an agent interprets the request, looks up information, weighs options, calls several tools and checks the result. Each step can consume tokens and compute. One simple business transaction can easily become a handful of AI transactions.

So why use an expensive AI agent for something a workflow, business rule or API can do?

| Technology | Best suited for |
| --- | --- |
| Business rules | Predictable decisions |
| Workflow automation | Structured processes |
| API integration | Exchanging structured data |
| Generative AI | Understanding unstructured information |
| Agentic AI | Complex, context-dependent tasks |

The cheapest architecture is not "AI-first". It is the one that uses the most cost-effective technology for each task. **Not every transaction needs AI.**

## 7. Nobody owns the savings

An AI program usually has a sponsor, a program manager, architects, developers, consultants and a platform owner. But who is responsible for actually reducing the operating budget?

The CIO implements the technology. The CFO expects the savings. Operational managers stay responsible for service delivery and are not eager to give up people or budget. The costs are central, the benefits are spread over the whole organization, and nobody collects them.

A made-up example of a company rolling out AI in its service management operations:

| Annual spend after implementation | Amount |
| --- | ---: |
| AI platform and licenses | €450,000 |
| Tokens and infrastructure | €250,000 |
| Integration and maintenance | €300,000 |
| AI governance and support | €200,000 |
| **Extra annual spend** | **€1,200,000** |
| Productivity gains on paper | €2,000,000 |
| Cost reductions actually realized | €400,000 |
| **Net annual impact** | **−€800,000** |

_Illustrative figures, not market averages. One-off implementation costs are left out._

On paper this company gained €2 million in productivity. In reality its annual operating costs went up by €800,000. The remaining gains may still be worth something, through more output, better service or more revenue, but that has to be proven, not assumed. A business case is not realized because the project manager reports that the technology went live.

## 8. Your suppliers want something different than you do

Enterprise AI is a great business for software vendors, hyperscalers, system integrators, consultancies and outsourcers. Vendors sell more subscriptions, cloud providers sell more consumption, and implementation partners get big transformation programs.

You, the customer, want to do more with less, deliver better service or earn more. Those goals are not automatically aligned. An outsourcer paid per hour or per head has little reason to introduce technology that sharply reduces the number of people it puts on your contract.

Outcome-based contracts help here. Instead of paying for agents, tokens, consultants or FTEs, pay for the cost and quality of the services delivered. That is the same point I made in [Beyond Everything as a Service](https://javc.nl/beyond-everything-as-a-service/): customers want to buy results, not the ingredients.

## 9. Automating the old process instead of rethinking it

The biggest opportunity of AI is not automating today's processes, but getting rid of the ones you don't need. Take a traditional IT service desk:

| Traditional | AI-assisted | AI-driven |
| --- | --- | --- |
| Employee submits a ticket | Employee submits a ticket | Employee request or detected event |
| Service desk classifies and assigns | AI classifies, summarizes and recommends | Automated diagnosis and authorized resolution |
| Specialist investigates and resolves | Specialist checks and resolves | Resolved automatically; people handle exceptions |

The first relies on people, the second helps those people, and the third removes the need for people in most cases. All three have their place, but their economics are completely different. Dropping AI into the existing operating model will not deliver what redesigning the operating model around automation does.

## 10. What the research says

The gap between AI adoption and financial results is well documented:

- In [McKinsey's State of AI 2025](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025), 39% of respondents reported any EBIT impact from AI, and most of them said it was less than 5% of their EBIT. In the [2026 edition](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) that figure is [37%, about the same](https://www.fm-magazine.com/news/2026/sep/companies-financial-value-from-ai-holds-firm-in-2026/), and about one in five respondents say AI operating costs limit how much they use it.
- A [2025 study in The Quarterly Journal of Economics](https://doi.org/10.1093/qje/qjae044) of 5,172 customer support agents found that AI assistance raised productivity by 15% on average, with big differences between experienced and less experienced staff.
- [RAND](https://www.rand.org/pubs/research_reports/RRA2680-1.html) found recurring causes of failed AI projects: a poorly defined business problem, inadequate data, insufficient infrastructure and too much focus on technology instead of results.

So AI can deliver real benefits. But a successful implementation and a successful business case are two different things.

## 11. Measure business value, not AI usage

Stop measuring an AI program by the number of agents, users, prompts or tokens. Measure what it does to the economics of your operation.

| Technology adoption KPI | Business value KPI |
| --- | --- |
| Number of AI agents | Cost per completed transaction |
| Number of AI users | Output per employee |
| Number of prompts | Cost per resolved request |
| Number of automated workflows | Less manual operational work |
| Platform adoption rate | Lower total operating costs |
| Number of use cases | Realized return on investment |
| Number of AI responses | Quality and accuracy of services |

Every significant use case needs a business owner, a baseline of today's cost and effort, a measurable target, and a way to check afterwards whether the benefit was actually realized. And judge AI spend against the total cost of delivering a service, not on its own.

## Conclusion

Buying a platform, appointing a Chief AI Officer, setting up an AI Center of Excellence and deploying hundreds of agents is not a business transformation. You have to separate three things: buying technology, improving productivity and realizing financial value.

The winners will not be the companies with the fanciest AI platforms or the biggest AI budgets. They will be the ones that know which work should be done by people, which by conventional automation, which really needs AI, and which should not be done at all.

The question for the board is not _"How much AI are we using?"_ but **"How much better, faster and cheaper do we run our business because of it?"** If nobody can answer that, you may not have an AI strategy. You may just have an AI budget.

_Do you see AI costs going up without the savings to match? I would love to hear how your organization deals with it._
