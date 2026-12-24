---
title: 'Goodbye 2026, Hello 2027: Why I Am Still an AI Evangelist'
date: 2026-12-24T13:00
categories:
  - AI4IT
  - ServiceNow
  - IT4ESM
excerpt: 2026 was the year AI had to show its bill. Investors punished software that is sold by the seat, generative AI sank into the Trough of Disillusionment, and newcomers went after ServiceNow's customers. What did I learn, and what do I expect from 2027?
image: /goodbye-2026-hello-2027.webp
readingTime: 8
popular: false
draft: false
lang: en
linkedin: ''
---

**In short:** 2026 was the year AI had to show its bill. Investors punished software that is sold by the seat, generative AI sank into the Trough of Disillusionment, and newcomers went after ServiceNow's customers. For 2027 I expect cancelled agent projects, tougher renewals and better questions. I am still an AI evangelist, but one who asks for the business case.

_Disclosure: I am an independent ServiceNow consultant. This is my own view, based on public sources up to 24 December 2026. It is not investment advice._

On 29 October, ServiceNow shares [fell 27%](https://247wallst.com/investing/2026/12/22/down-49-servicenow-stock-is-on-pace-for-its-worst-year-ever-time-to-buy-the-dip/), the biggest one-day loss in the company's history. On the same day Serval, a start-up founded in 2024 that wants to replace ServiceNow, [raised $150 million](https://thenextweb.com/news/serval-series-c-150m-3bn-valuation-sequoia) at a $3 billion valuation.

The one did not cause the other. But if you want to understand what happened to our market in 2026, start with that day.

## The SaaS Apocalypse came for the seat

It began in February. In 48 hours about $285 billion of software market value disappeared, and a trader at Jefferies called it [the SaaSpocalypse](https://www.nxcode.io/resources/news/saaspocalypse-2026-software-stock-crash). The fear is easy to understand: if AI agents do the work, who still needs all those user licenses?

Ten months later, the apocalypse turns out to be selective. The broad software fund IGV is down only about 1% this year, while ServiceNow has lost almost half its value. In a [VentureBeat survey](https://venturebeat.com/technology/the-saaspocalypse-has-winners-snowflake-databricks-and-crowdstrike-soar-while-buyers-cut-customer-service-and-design-software), 47% of respondents said their organization had cut or cancelled software because of AI. Of those, 44% cut customer service and help desk tools, more than any other category. Only 9% cut finance and ERP software.

That is our corner of the market. I estimate that the number of human fulfillers could [drop by 40 to 60%](/how-many-fulfillers-does-an-organization-really-have/) once agents work at scale, while the work on the platform keeps growing. SaaS will survive that. The price per seat will not, and I wrote about what could replace it in [Beyond Everything as a Service](/beyond-everything-as-a-service/).

## Meanwhile, AI fell into the trough

Investors feared that AI would do too much. Many organizations found that it did too little. In Gartner's [2026 Hype Cycle for AI](https://www.gartner.com/en/documents/8319853), generative AI sits near the bottom of the Trough of Disillusionment and AI agents have just passed the peak, according to a [published copy of the chart](https://darkopavic.xyz/gartner-ai-hype-cycle-2026/).

So the agents are next. [Gartner says](https://www.gartner.com/en/articles/hype-cycle-for-artificial-intelligence) that only 17% of organizations have deployed them, and expects more than 40% of agentic AI projects to be cancelled by the end of 2027. The reasons are cost, unclear value and weak risk controls. I recognize the pattern: AI is [bought before the problem is known](/why-enterprise-ai-platforms-cost-so-much-and-deliver-so-little/), added on top of everything else, and nobody owns the savings.

I don't see the trough as bad news. It is the moment when the demo budget runs out and somebody finally asks what it costs and what it brings.

## What I learned by building it myself

I published 33 articles this year. Until May they were mostly about the plumbing: CSDM, ITIL and the question [when a CMDB is "done"](/when-is-the-cmdb-done/). Then I took an AI masterclass, and things got a bit out of hand.

In 2022 it took me an entire Christmas holiday to build my website in WordPress. In October I [rebuilt it with AI in two evenings](/ai-part-4-goodbye-wordpress-php/). Then I met the other side: crawlers posing as humans [read every page I had](/ai-scraping-a-threat-or-a-joy/) and asked my chatbots suspicious questions.

I also turned a list of IT management tools into the [IT4ESM Atlas](/it4esm-atlas/), a catalogue of 2,378 products that AI agents keep up to date. Two things stand out:

- **There are far too many tools.** The Atlas counts more than 1,500 vendors, and 102 products for IT service management alone. I expect consolidation.
- **They help you run things, not decide things.** 1,414 products support Service Delivery. Fewer than 100 support strategy and design.

My biggest lesson is that the two halves of my year belong together. An agent cannot assess a change if nobody knows what depends on what. The boring CMDB work from the spring turned out to be the AI strategy for the autumn.

## Who did what in 2026

| Vendor | What happened | What I make of it |
|---|---|---|
| **ServiceNow** | Put AI in [every license tier](/servicenow-foundation-advanced-prime-what-is-in-each-tier/). [Subscription revenue grew 21%](https://uk.finance.yahoo.com/news/servicenow-reports-third-quarter-2026-201000609.html) in the third quarter | Not a company in trouble, but AI is now part of every renewal, and so is its price |
| **Serval** | Says its recurring revenue doubles every quarter and that Lucid Motors [left ServiceNow in 45 days](https://thenextweb.com/news/serval-series-c-150m-3bn-valuation-sequoia) | Impressive, but these are its own claims. Ask for references of your size |
| **Xurrent** | Launched [AI agents](https://www.xurrent.com/press-release/xurrent-extends-ai-fabric-autonomous-agents-mcp-server) and ITAM, and entered Gartner's ITSM Magic Quadrant | AI is [included in every subscription](https://www.xurrent.com/blog/xurrent-2026-year-review). Refreshing in a year full of token bills |
| **Atomicwork** | Launched an AI workforce and [ITSMBench](https://www.prnewswire.com/news/atomicwork-inc/), a benchmark for AI in ITSM | We need more measuring and fewer demos |

One practical note: the year ended with a [critical vulnerability](https://thehackernews.com/2026/12/critical-servicenow-ai-platform-bug.html) in ServiceNow that was exploited before it was fixed. Hosted instances have been updated. If you host it yourself, please check before you open the champagne.

## AI added on, or AI built in?

Behind these vendors sits a more basic choice. Do you add AI to the platform you have, so that people get through their tickets faster? Or do you build your ESM solutions on an AI-native platform, where agents do the work and people handle the exceptions?

**The case for adding on is context.** [Forrester's Charles Betz](https://www.forrester.com/blogs/atlassian-and-servicenow-the-dominant-ai-enabled-it-management-platforms-lean-into-context-graphs/) argues that ServiceNow and Atlassian hold structured enterprise context at a scale no start-up can credibly claim.

**The case for building in is freedom from the past.** [Deloitte](https://www.deloitte.com/us/en/insights/industry/technology/technology-media-and-telecom-predictions/2027/ai-agents-in-enterprise-software.html) points to products without legacy architecture and with more flexible pricing. It also warns that replacing established suites may prove very difficult in 2027.

**Until now, many did both.** In January, investor [DTCP](https://www.dtcp.capital/fileadmin/DTCP/Bilder/News/202601_AI_ITSM_DTCP_Report.pdf) found that most AI-native start-ups act as a layer on top of ServiceNow. By including AI in its seat licenses, ServiceNow has made that financially difficult for them. That said, the move also opened up new business opportunities. Newcomers don't have to drag legacy code along, so it is now relatively easy for them to produce a viable business case to replace ServiceNow.

My own rule of thumb:

- **Good CMDB, heavily regulated processes?** Add AI to what you have.
- **Over-customized platform, poor data?** Take a serious look at a fresh start.
- **Either way, redesign the work.** An AI-native platform that runs your old processes is just a newer way to do the same work.

## First, my old predictions

Before I look ahead, I should mark my own homework. At Christmas 2024 I wrote about [the elephant in the room](/can-we-talk-about-it/).

- **Right:** ServiceNow had to go all-in on AI before newcomers started taking its clients.
- **Right, and now a sales pitch:** last Christmas I argued that [the CMDB's real job is to provide context](/how-to-operationalize-csdm5/). In 2026, context became the word the big platform vendors used to sell their AI.
- **Too optimistic:** I quoted ServiceNow's expectation of fully autonomous agents by 2027. In a [survey by ITSM.tools](https://itsm.tools/state-of-agentic-ai-in-itsm-2026/), only 6% were largely autonomous across multiple ITSM processes. Poor data quality was the most cited barrier.
- **Still waiting:** I also predicted that we would all play golf every day.

## What I expect from 2027

1. **Agents slide into the trough.** Many projects will be stopped for lack of a business case. The narrow ones, with one task, one owner and a measurable result, will survive and grow.
2. **The renewal becomes a real decision.** Over the next two years, most legacy ServiceNow contracts will come up for renewal. Customers will find that including Now Assist and AI tokens in the seat licenses changes the total cost of ownership of the platform, while it may not add proportional value to the business. Most will still renew, but for a shorter term, with harder questions and [an alternative on the table](/who-tells-you-to-switch-and-when/).
3. **Pricing gets messy.** Seats, assists, tokens and outcomes will exist side by side, sometimes in one contract. I expect the first serious deals in which the vendor or MSP shares in the savings.
4. **The newcomers have to prove themselves.** Doubling every quarter cannot last. Some will show large, long-running customers. Others will be bought or disappear, so check your exit clause before you check the feature list.
5. **Security sets the pace.** Attackers now use AI to turn a patch into an exploit, so the time to patch shrinks from weeks to hours. A weekly CAB will not keep up.
6. **Agents get an owner.** An agent that can act in your systems needs an identity, permissions, a cost center and somebody who is responsible for it. Put it in the CMDB, like any other product.

And an AI winter? I put the chance of a real one [at 30 to 40%](/ai-winter-3-0/). If it comes, I expect it from security or geopolitics rather than from disappointment.

## So why am I still an evangelist?

Because I stopped talking about AI and started building with it. The hurdle I expected turned out to be a low threshold.

That does not mean everything needs AI. A business rule that works is still cheaper than an agent that thinks about it. But this technology will change how we work, and the trough is the best time to learn it: expectations are low, and there is time to do it properly.

So here is my suggestion for January:

1. Pick one process that annoys people.
2. Write down what it costs today.
3. Fix the data underneath it.
4. Let AI do only the part that needs AI.
5. Measure again in April.

If it saved money, do the next one. If it didn't, you have learned something for the price of one process instead of one platform.

To my fellow ServiceNow consultants: the platform will still be there in 2027, but our work will look different. Customers will need people who understand both the old world and the new one. I intend to be one of them.

Thank you for reading, commenting and disagreeing with me this year. I wish you a wonderful Christmas and a healthy 2027, preferably with a good glass of champagne. I happen to know [a website](https://champagne360.nl) for that.

**Which process would you pick in January? I would love to hear it.**
