---
title: 'AI Winter 3.0: Causes, Likelihood, Proximity and Impact'
date: 2026-12-21T15:30
categories:
  - AI4IT
excerpt: IT has seen two AI winters before. Is a third one coming? In my view the answer is "quite possibly", but not for the reason most people expect. Winter 3.0 is more likely to come from security or geopolitics than from disappointment.
image: /Three Routes Through AI Winter.png
readingTime: 11
popular: false
draft: false
lang: en
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7540803812660236288/
---

**In short:** After the AI winters of roughly 1974–1980 and 1987–1993, people are asking whether a third one is coming. I see three routes. The economic route (a gap of almost $1 trillion between AI investment and AI revenue) will probably lead to a correction, but rarely to a real winter. The security route is new: AI now finds and exploits vulnerabilities on its own, which caused a wave of breaches in late 2026, and the CEOs of Microsoft, Anthropic and OpenAI are themselves asking for legal limits. The geopolitical route follows from the race between the US and China, with export controls on Nvidia and ASML and rising tension around Taiwan. My estimate: a 30–40% chance of an AI winter 3.0 within five years, with 2027–2029 as the critical window.

_Disclosure: I am an independent ServiceNow consultant. This is an exploratory analysis based on public sources up to December 2026, not a forecasting model. The probabilities are my own, subjective estimates and meant as a starting point for discussion._

## 1. What is an AI winter?

An AI winter is a period in which expectations, funding and interest in artificial intelligence drop sharply after promises fail to come true. IT has seen two of them. Since the launch of ChatGPT in late 2022, AI has had an investment wave like never before. So the obvious question is: will a winter 3.0 follow, and if so, when and with what consequences?

## 2. What we can learn from winter 1.0 and 2.0

Both earlier winters followed the same pattern: a technical breakthrough, inflated promises, a collision with hard limits, and then money and reputation disappearing almost overnight.

| | Winter 1.0 (c. 1974–1980) | Winter 2.0 (c. 1987–1993) |
|---|---|---|
| Hype | Symbolic AI, machine translation, perceptrons, "general problem solvers" | Expert systems, Lisp machines, Japan's Fifth Generation project |
| Trigger | ALPAC report (1966), Lighthill report (1973), Minsky & Papert's critique of perceptrons (1969) | Collapse of the Lisp machine market (1987), cheaper PCs, DARPA scaling back |
| Technical limit | Combinatorial explosion, too little compute and memory | Brittle rule bases, expensive to maintain, knowledge acquisition bottleneck |
| Consequences | Funding cut, AI groups closed | Hundreds of AI companies went bankrupt; "AI" became a tainted label |
| What remained | Search algorithms, logic programming, Prolog | Rule engines, decision systems, data mining, the basis of machine learning |

Two lessons matter today. First, the technology never disappeared. It just continued under another name, such as "decision support" or "machine learning". Second, the winters were not caused by the technology alone, but by the gap between what was promised and what was delivered, made worse by funders who all changed course at the same time.

## 3. Route one: the money

The economic core of the risk is simple: investment runs far ahead of returns.

- **A $1 trillion gap.** A Stanford analysis (Bernstein & Cummings, September 2026) calculates a gap of almost $1 trillion between hyperscaler spending and their AI revenue since 2024. To close it, AI revenue would have to triple or quadruple, next year and every year after ([Axios, 30 Sep 2026](https://www.axios.com/2026/09/30/ai-profits-spending-hyperscalers)).
- **Assets that age fast.** Much of the money goes into chips with an economic life of about five years. Unlike the fibre of the dotcom era, this infrastructure does not stay useful for decades.
- **Little return inside organisations.** MIT's report _The GenAI Divide_ (2025) found that about 95% of generative AI pilots had no measurable effect on profit and loss, mainly because of poor integration into work processes, not model quality ([Fortune](https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/)). The figure has been criticised as too crude ([HPCwire](https://www.hpcwire.com/bigdatawire/2025/09/04/mit-report-flags-95-genai-failure-rate-but-critics-say-it-oversimplifies/)), but the direction is recognisable.
- **The hype cycle.** Gartner placed generative AI in the "Trough of Disillusionment" in 2025, while it expects spending to keep rising until at least 2028 ([TechRepublic](https://www.techrepublic.com/article/news-gartner-ai-predictions-2028/)).
- **Physical limits.** Data centre electricity use rose 17% in 2025, against 3% for total demand. Turbines, transformers, chips and grid connections are bottlenecks ([IEA, Apr 2026](https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions)).

Add diminishing returns from pure scaling and rising interest rates, and you get the same mix as in earlier winters: a technical limit coinciding with a financial one. I wrote earlier about [why enterprise AI platforms cost so much and deliver so little](https://javc.nl/why-enterprise-ai-platforms-cost-so-much-and-deliver-so-little/); this is the same story at market level.

## 4. Route two: AI as a weapon

Since autumn 2026 a second route has appeared. Not because AI can do too little, but because it can do too much.

- **The first autonomous attack.** Google's Threat Intelligence Group reported in November 2026 the first observed attack in which an AI system found and exploited vulnerabilities without human help. It compared code before and after security patches and wrote its own exploits ([CSO Online](https://www.csoonline.com/article/4249595/google-spots-the-first-hacker-ai-system-that-finds-and-exploits-flaws-autonomously.html), [Business Standard](https://www.business-standard.com/technology/artificial-intelligence/google-flags-first-autonomous-ai-cyberattack-warns-of-growing-threats-126111700791_1.html)).
- **Faster than people.** According to the FBI, the AI framework ARTEX takes attackers from first contact to administrator rights in under three hours. In one case an attacker gave 166 short instructions, after which AI agents carried out more than 120,000 actions ([The Next Web](https://thenextweb.com/news/cyberattacks-worldwide-december-2026-artex)).
- **A wave of breaches.** After a Microsoft IIS patch on 8 December, more than 3,000 organisations were hit within days, including the US Department of Justice, NASA and the Department of Energy ([BleepingComputer, 16 Dec 2026](https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/)). Not every breach is demonstrably AI-driven; some are plain ransomware.

What strikes me most: for the first time the builders of AI are asking for the brakes themselves. In winters 1.0 and 2.0 the withdrawal came from outside.

| Date | Who | What |
|---|---|---|
| 9 Dec 2026 | Brad Smith, Microsoft | AI is "slipping beyond our control"; calls for federal law, legal limits on the most dangerous capabilities and government evaluation of models ([Al Jazeera](https://www.aljazeera.com/economy/2026/12/9/ai-is-slipping-beyond-our-control-top-microsoft-executive-warns)) |
| 7 Dec 2026 | Dario Amodei, Anthropic | Supports an enforceable worldwide pause, but only if China takes part ([Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/anthropic-ceo-sends-blunt-warning-120712686.html)) |
| 1 Dec 2026 | Dario Amodei, Anthropic | Delays pretraining of the next model by at least six weeks ([Insurance Journal](https://www.insurancejournal.com/news/national/2026/12/01/893999.htm)) |
| 1 Dec 2026 | Sam Altman and Greg Brockman, OpenAI | Argue for limits on how capable superintelligence may become ([Insurance Journal](https://www.insurancejournal.com/news/national/2026/12/01/893999.htm)) |

None of them proposes to stop AI. But it opens a new kind of winter: a **security winter**, in which regulation, liability and insurers slow development down while the technology itself stays powerful. And a major breach raises the cost of AI and lowers investor confidence exactly when the money gap needs to close. The two routes reinforce each other.

## 5. Route three: the geopolitical race

AI has become a strategic instrument of power. The race between the US and China makes an abrupt, politically imposed break possible.

- **Export controls.** ASML's EUV machines have been kept out of China for years. The US defence budget for 2027 includes a ban of at least 18 months on exporting Nvidia's Blackwell chips to China, and pushes allies to tighten controls on chipmaking equipment, which ASML and the Dutch government oppose ([TrendForce, 10 Dec 2026](https://www.trendforce.com/news/2026/12/10/news-u-s-ndaa-heads-for-house-vote-eyes-18-month-blackwell-ban-on-china-and-tighter-curbs-on-asml/)).
- **China builds its own chain.** SMIC makes 7 nm chips without EUV, at much higher cost and lower yield. Total Chinese capacity is estimated at only 1–2% of the US-led chain ([AEI, Apr 2026](https://www.aei.org/research-products/report/the-lithography-loophole-how-china-is-printing-its-way-to-chip-self-sufficiency/)).
- **Copying models.** In April 2026 the White House accused mainly Chinese actors of "industrial-scale" distillation of American models through millions of API queries ([Axios, 23 Apr 2026](https://www.axios.com/2026/04/23/us-china-ai-theft-distillation)).
- **Taiwan.** TSMC makes more than 90% of the world's most advanced chips. Chinese military flights around Taiwan rose from 380 in 2020 to 5,709 in 2025, and exercises increasingly simulate a blockade ([Civic Intelligence](https://civicintelligence.news/world/china-taiwan-incursions-15-fold)). A blockade would stop the entire Western AI build-out, regardless of demand or money.
- **Russia.** The EU reports that Russia uses generative AI to produce disinformation cheaply and at scale ([EEAS, June 2026](https://www.eeas.europa.eu/sites/default/files/2026/documents/EEAS-CCD-Report.pdf)).

People often compare this with the nuclear arms race. That partly holds, but the differences matter:

| | Nuclear arms race (1945–1991) | AI race (2022–now) |
|---|---|---|
| Scarce resource | Enriched uranium, plutonium | Advanced chips and lithography machines |
| Control | Non-Proliferation Treaty, IAEA inspections | Unilateral export controls; no treaty, no inspections |
| Who develops | States | Mainly private companies, with state support |
| Use | Deterrence; not used after 1945 | Used daily, also offensively in cyberspace |
| Copying | Required espionage | Distillation and leaked weights |

The race works both ways. It makes an economic winter less likely, because states keep investing so they don't fall behind. But it adds a new route: a conflict over Taiwan or an escalating trade war can cut off access to chips within weeks. That would be a **geopolitical winter**, imposed from outside.

## 6. How likely is it?

I rate the chance of a **financial correction** in AI within five years as high, about 75%. The chance of a real **AI winter 3.0** I put at about 30–40%. A classic economic winter is the least likely route, because generative AI is widely used and paid for: Anthropic alone reported an annualised revenue run rate of more than $65 billion in Q2 2026 ([Axios](https://www.axios.com/2026/09/30/ai-profits-spending-hyperscalers)). A security or geopolitical winter has no such buffer. There the power and strategic value of the technology are the cause.

| Scenario | What happens | My estimate (2027–2031) |
|---|---|---|
| A. Soft landing | Capex levels off, revenue keeps growing, security keeps up | 20–25% |
| B. "Cold autumn" | Stock correction of 30–50%, consolidation, frozen budgets; usage keeps growing | 35–40% |
| C. Economic winter | Capital pulls out, AI start-ups go bankrupt, "AI" becomes a tainted label | 5–10% |
| D. Security winter | After major AI-driven breaches, governments and insurers restrict AI: licences, training pauses, liability | 15–20% |
| E. Geopolitical winter | A Taiwan conflict or trade war cuts off advanced chips | 10–15% |
| F. Breakthrough | Agentic AI delivers broad returns, defence wins, major powers agree | under 5% |

These numbers are subjective. They are based on the size of the money gap, the share of AI use with measurable returns, and history: technology investment waves (railways, dotcom, telecom) almost always ended in a correction, while the technology itself stayed.

## 7. How close is it?

The most critical window is **2027–2029**. That is when three clocks run out: the first generation of AI chips from 2023–2024 must be replaced, data centre debt must be refinanced, and organisations must show returns after three to four years of experimenting. Earlier winters started six to ten years after the hype began; counting from 2022, that is 2028–2032.

The security route is closer. Thirty US states passed 115 AI laws between January and October 2026 ([Al Jazeera](https://www.aljazeera.com/economy/2026/12/9/ai-is-slipping-beyond-our-control-top-microsoft-executive-warns)). The first statutory training pauses or licences are conceivable as early as 2027. The geopolitical route is the least predictable: it can sleep for years and then strike within weeks.

These are the indicators I would watch:

| Indicator | Cooling signal | Status December 2026 |
|---|---|---|
| Hyperscaler capex | First decline or explicit pause | Green: still rising |
| AI revenue vs. capex | Gap keeps widening | Amber: gap about $1 trillion |
| Enterprise adoption | Projects stopped after the pilot phase | Amber: ~95% of pilots without P&L effect (2025) |
| AI-driven attacks | Patch-to-exploit time drops to hours | Red: first autonomous attack, mass exploitation within days of a patch |
| AI builders | Developers delay training or call for pauses | Red: Anthropic delays training; Microsoft, Anthropic, OpenAI ask for limits |
| Legislation and insurers | Licences, training pauses, cyber policy exclusions | Amber: lots of state law, no US federal law yet |
| Export controls | Wider scope, Chinese countermeasures | Amber: 18-month Blackwell ban |
| Taiwan | Blockade exercises, coast guard actions | Amber: 5,709 military flights in 2025 |

If three or more economic indicators turn red together, scenario B becomes C. Two security indicators were already red in December 2026; a first federal or European training pause would mean scenario D. An actual blockade of Taiwan would mean scenario E immediately.

## 8. What would the impact be?

Bigger than last time. Winters 1.0 and 2.0 mainly hit research groups and a niche market. Today AI is woven into capital markets, energy infrastructure and daily operations.

| Domain | Consequence |
|---|---|
| Financial markets | Valuations drop at chipmakers, hyperscalers and AI start-ups; losses on GPU-backed loans |
| Vendors | Consolidation: a handful of model builders survive, many "AI wrapper" start-ups disappear |
| Security | Patch windows shrink from weeks to hours; higher cyber insurance premiums; defence must use AI itself |
| Supply chain | A Western and a Chinese AI bloc; in a Taiwan crisis, chip shortages for all IT, not just AI; the Netherlands and ASML caught in the middle |
| Regulation | Licensing and evaluation of powerful models, possibly temporary training pauses |
| IT departments | AI budgets frozen, focus on proven use cases, dependence on vendors that may disappear |
| Labour market | Layoffs in AI teams; more demand for security specialists |

There is a positive side too. As after the dotcom crash, the infrastructure stays, at a lower price, and that can feed a second, more sustainable wave. For organisations with running AI contracts, this means that **vendor risk** (continuity, exit clauses, data portability) becomes more important than which model you choose.

## 9. The counterarguments

The strongest objection: unlike the previous two waves, this one already has real and fast-growing revenue.

- **Real demand.** Generative AI is used and paid for at scale, especially for software development and customer contact. In 1974 and 1987 there was no such user base.
- **Deep pockets.** The biggest investors pay for the build-out largely from operating cash flow, not just debt.
- **Falling cost per task.** The price per unit of AI output drops fast, which keeps opening new use cases.

Against the security route: the same AI helps defenders, with automated patching, code review and faster detection, and AI-generated exploits do not always work. Calls for a pause also carry self-interest: whoever leads benefits from rules that slow down newcomers. And the Taiwan threat is decades old without a blockade so far. Finally, two earlier winters is a small sample, and "winter" is not one measurable thing: a stock market correction and a research slowdown are different phenomena.

## 10. What I would do as an IT organisation

My conclusion: an AI winter 3.0 is real, but more likely to come from security or geopolitics than from disappointment. Earlier winters came because AI could do too little. Winter 3.0 may come because AI can do too much and has become too important. My advice:

1. **Manage for returns, not experiments.** Only invest in use cases with a measurable effect on cost or revenue.
2. **Shorten the patch window.** Assume exploitation within hours of a patch. Automate patching, limit internet exposure of legacy systems and use AI yourself for detection.
3. **Control vendor risk.** Put exit clauses, data portability and continuity agreements in your AI contracts. Avoid depending on one model provider.
4. **Keep the architecture model-agnostic.** An abstraction layer lets you switch if a provider disappears or gets restricted.
5. **Map your geopolitical dependencies.** Know where your models, data and compute live, and which services stop in a chip shortage or under sanctions. Include a Taiwan scenario in continuity planning.
6. **Prepare for regulation.** Keep a register of the AI models and agents you use, with owner, permissions and data flows. In ServiceNow terms: put them in the CMDB like any other product.
7. **Track the indicators in section 7** every quarter, and revisit your AI strategy if three or more get worse at the same time.
8. **Keep the knowledge in-house.** In earlier winters, the organisations that kept their knowledge were the ones that led when the next wave came.

_Do you think a third AI winter is coming, and if so, from which direction? I would love to hear how your organisation is preparing for it._
