# SFC Website — Content Source of Truth

**Status:** working draft · created for the `redesign` branch
**Purpose:** single reconciled record of what the site should say, and where every fact comes from.

## Source precedence

When sources disagree, higher wins:

1. **Client Notion doc** — *SearcherBoost by SFC* ([link](https://app.notion.com/p/SearcherBoost-by-SFC-201d601f1728806eb7dbef1547aa294b)) — pasted in full in §3
2. **Live site** — <https://www.searchfundcoalition.com/> — scraped, §2
3. **Client feedback doc** — *Website Feedback - SFC X Caprae*, §4
4. **The existing `index.html`** — §1. **Treated as outdated.** Where it conflicts with 1–3, it is wrong and gets corrected.

> Anything marked **`TODO-CLIENT`** is an open question. Do not invent an answer. Full list in §7.

---

# §1 · What the current build says (to be corrected)

Extracted verbatim from [index.html](index.html). This is the *old* story, recorded so we know exactly what to change and can grep for it.

## 1.1 Headlines used across the 8 concepts

| Concept | Hero headline |
|---|---|
| A1 The Wall | "Don't search alone." |
| A2 Split Cell | "Only so many good searchers." |
| A3 Single Cell | "It's always been about *us*, not me." |
| B1 Cover Story | "The loneliest two years of your *career*." |
| B2 The Letter | *(letter format, no headline)* |
| B3 Pinboard | "Don't search *alone*." |
| C1 Warm Classic | "A coalition of searchers, operators, and the people who *fund them*." |
| C3 Editorial Conversion | "Nobody buys a company *alone*." |

## 1.2 Stats claimed (`STATS`, index.html:~960)

- `3,000+` in the community network
- `75+` events hosted since 2020
- `200+` trusted partners & mentors

> ⚠️ Live site shows placeholder labels only ("Network Stat", "Events Stat", "Partners Stat") — no numbers. **`TODO-CLIENT`: are 3,000 / 75 / 200 still accurate?**

## 1.3 Pricing claimed — ❌ WRONG

```
$1,499 / year   — "SearcherBoost · paid membership"
"Cohorts open twice a year."
```

**Corrected by Notion doc → see §3.6.** Real model is 3 tiers, $99/month.

## 1.4 The "all events are free" claim — ❌ WRONG

14 occurrences of "free" in the file. The load-bearing ones:

- `S.boost`: "The **free events are the front door and always will be**. Boost is the smaller room"
- `S.events` heading: **"75 events. All free."**
- B3 hero tally row: `Events cost` → **"Free, forever"**
- B3 trio card: chip **"Free, forever"** + "Seventy-five hosted, **none paywalled, and that isn't changing**."
- `EVENTS[3]`: "Free, as all 75 have been"
- A2/B1 note strips: "Free to attend"
- `S.ticker` aside, C1/C3 hero strips

**Corrected by client feedback §4 + Notion §3.6.** There are free events *and* paid/exclusive events.

## 1.5 Membership benefits claimed (`BOOST`)

1. Twice-monthly accountability groups — same six people, all cycle
2. Weekly office hours with deal-team experts
3. Operator mentorship — people who have already closed
4. The resource wiki: LOIs, QoE scopes, lender lists
5. Private WhatsApp that is actually used

> ⚠️ Notion says accountability groups are **monthly**, not twice-monthly. Notion says nothing about WhatsApp specifically ("Private Community"). Cohort size "six people" appears **nowhere** in Notion — Cohort 1 had **12 searchers**. See §3.2, §5.

## 1.6 Problem framing (`PROBLEMS`)

| # | Heading | Body |
|---|---|---|
| Problem 01 | Credibility | "A thesis and a spreadsheet is not a reason for a broker to call you back. You have no track record yet, and everyone you need — lenders, sellers, investors — is pricing that in." |
| Problem 02 | Feeling alone | "Searching is isolating, uncertain, and takes longer than anyone admits. Nobody at home can tell you whether month 14 with no LOI is normal. It is." |
| So we built | A room you keep showing up to | "75 events since 2020. Free. The same people in them, month after month, which is the only way anyone ends up vouching for you." |
| And then | A smaller room | "SearcherBoost: six people who notice when you go quiet, and a deal team on the phone the week you actually need one." |

> Rows 3–4 contain the wrong facts (free/six people). Rows 1–2 are consistent with the live site's framing and can survive.

## 1.7 The four-stage journey (`STAGES`)

| Stage | Duration | Detail |
|---|---|---|
| Exploring | 0–6 months | thesis, funding path, first calls |
| Searching | 12–24 months | outreach, CIMs, brokers, no's |
| Under LOI | 60–120 days | diligence, SBA 7(a), QoE |
| Operator | day one onward | you own it. now what? |

Support systems feeding in (`SUPPORTS`): Operator mentors · Accountability group ("twice monthly, same 6 people") · Deal team office hours ("weekly · lenders, QoE, legal") · 200+ partners.

> Client **prefers the radial version** of this diagram (§4). Content is broadly reusable; the "twice monthly, same 6 people" label needs correcting.

## 1.8 Events listed (`EVENTS`) — needs replacing

| Loc | Event | Sub | Detail |
|---|---|---|---|
| NYC | Deal Team & Coworking Day | SBA & Debt Lunch & Learn | Sarah Andrews, Live Oak Bank · Jared Johnson, First Internet Bank · Ross McClellan, Rapid Business Plans |
| NYC | ETA & SMB Breakfast | 35 searchers, operators and lenders in one room | Every face on this page was in it |
| NYC | Deal Team Intro | each partner gets four minutes, no decks | Legal · lending · QoE · insurance · HR |
| Next | NYC breakfast — date to be set | announced to the list before anywhere else | ❌ "Free, as all 75 have been" |

## 1.9 Testimonials (`TST`) — all invented

Six quotes, **none real**. Attributed by context only ("Searcher, month 19", "Operator, acquired 2023"). The build's own README states they "need replacing with real ones before this goes anywhere near production."

Real named people that *do* appear (from actual event photos):
- **Sarah Andrews** — Live Oak Bank
- **Jared Johnson** — First Internet Bank
- **Ross McClellan** — Rapid Business Plans

> **Replace with Grania Michel (§3.8)** — the first real, attributable success story.

## 1.10 Certified Searcher badge — invented criteria

Labelled "In development · not yet issued". Invented criteria:
- A live website and a written thesis you'll defend
- Conversations on record with at least two SBA lenders
- Capital vetted — or a documented self-funded plan
- Two operators who will take the reference call

> Client: "We like the idea… but we don't have the structure built right now" (§4). **`TODO-CLIENT`**: keep as illustrative placeholder, or hold?

## 1.11 Partner logos — 20, outdated

First Internet Bank · Live Oak Bank · Huntington · Main Street Capital · Search Fund Ventures · PROX Capital · STREAM Capital Partners · Cayne Crossing · Hollywell Partners · Feta · Oberle · New CoRisk · Aspen HR · System Six · Appletree · Albrecht Law · Barlow & Williams · SMB Law Group · Cullen & Dykman · Baker Newman Noyes

> Client: "Some partner logos and names are outdated… we can provide the list once the structure is finalised" (§4). **Blocked — do not rebuild until list arrives.**

## 1.12 Other reusable copy from the build

- Brand meaning: **"'Coalition' means a collective of experts who come together for actionable good."**
- Founder line: **"It's always been about us, not me."** (used in footer + A3 hero)
- Origin story: felt hexagon acoustic panels behind the founder's desk — "Everything on this site is that wall."
- Why hexagons: "they tile without gaps, which is a reasonable thing for a coalition to be made of."
- Founded **2020, New York**.
- Founder letter (B2) — first event had 11 people; "I had to ask a friend to come so it wasn't nine."

> ⚠️ The letter says events "are still free, and they will stay free" — needs correcting. Client liked the letter's *personal feel*; keep the form, fix the facts.

---

# §2 · Live site — scraped truth

Source: <https://www.searchfundcoalition.com/> · scraped 2026-08-21

## 2.1 Hero

> **Search Fund Coalition**
> **Empowering Acquisition Entrepreneurs**
> "Join a thriving community of searchers, operators, investors, and advisors building the future of small business acquisition."

CTA: **"Join"**

## 2.2 Problem section — "We Get It—The Grind is Real"

> "Searching for the right business is isolating, overwhelming, and resource-intensive. Long hours, constant uncertainty, and doing it alone—it's exhausting. But it doesn't have to be."
>
> **"Don't search in isolation. Search with us."**

> ✅ Note: the live site's line is **"Don't search in isolation"**, not the build's "Don't search alone."

## 2.3 Stats

Rendered as placeholder labels only — **"Network Stat"**, **"Events Stat"**, **"Partners Stat"**. No figures. → **`TODO-CLIENT`**

## 2.4 SearcherBoost section

> "Premium Community with accountability, coaching, connections and resources for serious searchers through our flagship premium program."
> *"Get the Network That Moves You Forward."*

CTA: **"Apply Now"**

## 2.5 Events section

> "From ETA Deal Team Day to monthly panels and networking events—connect, learn, and grow with our high-impact gatherings."

Sub-tabs: **"Featured"**, **"Upcoming"**

## 2.6 Resources section

> "Exclusive interviews, deal walkthroughs, templates, and curated ETA insights to power your journey."

Adjacent label: **"Community"**

## 2.7 Closing CTA

> **"Ready To Join?"**
> "Plug into the Search Fund Coalition network and take your acquisition journey to the next level!"

CTA: **"Join Now"**

## 2.8 Footer / About

> "Since 2020, SFC has been on a mission to support the ETA Ecosystem with educational and networking events."
> LinkedIn · X ([@searchfundco](https://x.com/searchfundco)) · Email
> "© Search Fund Coalition LLC. All rights reserved."

## 2.9 Real event names confirmed externally

Verified via Luma + Searchfunder listings:

- **ETA Deal Team Day** — NYC and Miami editions
- **NYC Deal Team & Coworking Day**
- **ETA Capital Forum** / **ETA Capital & Coworking Day** — <https://luma.com/sfccf>
  - ~7 hours · New York · "community focused, capital-first event"
  - Panels: **"Capital Raise 101"**, **"ETA Debt Deep Dive"**, **"Collaborative Capital"**
  - Agenda: open networking → Collaborative Capital Roundtable (investor, legal, operator, debt) → lunch, networking, deal review, capital pitch
  - **Early-bird discount pricing existed** → ✅ confirms events are ticketed, not all free
  - "designed for Active Searchers"
  - Firms referenced: Prox Search Capital · Cullen Dykman LLP · SMB Law Group LLP · Live Oak Bank · First Internet Bank · Kando Capital · ETA Funding Partners · SMB PE
- Events calendar: <https://luma.com/sfc> (currently showing no upcoming events)

---

# §3 · Client Notion doc — *SearcherBoost by SFC*

**This is the highest-precedence source.** Reproduced faithfully.

## 3.1 Intro

> # 🚀 SearcherBoost by SFC 🔍
>
> Welcome to SearcherBoost by Search Fund Coalition — we're so glad you're here!
>
> SearcherBoost is the byproduct of years of Event and Community based support from Search Fund Coalition
>
> **Our #1 Goal Is Providing The Support You Will Need to Successfully Acquire & Operate**
>
> We know from firsthand experience that the journey of a Searcher can be long, lonely, and exhausting. Which is why we can confidently say that—if you're reading this right now—you've come to the right place.

## 3.2 What You'll Get as a Member

### Dedicated Monthly Peer Accountability Group
> Let's face it "Hey, does anyone want a peer group?" posts only last a month or two. Real peer groups gather to discuss goals, keep momentum, troubleshoot blockers, and track key metrics. We're not gonna "hustle culture" you. But we will help you build momentum, sanity-check your pipeline, and track what matters so your Search doesn't stall.

> ⚠️ **Monthly**, not "twice-monthly" as the build claims.

### Weekly Expert Deal Team Focused Office Hours
> We host live sessions where Searchers bring current challenges and get direct feedback from deal experts and ETA industry advisors / mentors. It's a space to pressure-test your thinking, stress-check deals, or just ask the hard questions out loud.

### Private Community
> This is where most of the in-between moments happen — quick questions, deal reviews, progress updates, and quiet encouragement. It's Searchers talking to Searchers, with advisors chiming in when it counts. The chat is active, but not noisy—signal > spam.

### Tactical Support
> For members going through launch planning, IOI/LOI negotiation, or diligence, they can have one-on-one tactical calls with our team of experts of ETA who are ready to support you. These are short, practical sessions to help you make real decisions without losing momentum.

### Getting Started
> ⚠️ **In the source doc this section's body is an exact duplicate of "Tactical Support" above — its real content is missing.** → **`TODO-CLIENT`**

### Deep Resource Access & ETA Discounts
> We're not only promising "templates"—we're sharing living documents. Deal memos. Post-close onboarding plans. Diligence workflows. All built by those who are in the game, not theory writers. Oh, and you can also save thousands of dollars working collaborative with our expert network.

> *(This paragraph appears twice in the source doc; the second copy omits the savings sentence.)*

## 3.3 Why It Works

> SearcherBoost works because it's built around what Searchers actually need — **accountability, perspective, and timely feedback**. Not once a quarter. Not after a crisis. But week by week, in a format that fits the pace of your Search.
>
> We've seen too many smart, motivated Searchers get stuck for months in the wrong deal, or lose momentum because they didn't have the right sounding board. Sometimes, all it takes is a five-minute conversation to change the direction of your Search. That's what this community is designed to create — more of those moments, and fewer wasted cycles.
>
> We are here to drive successful outcomes.

## 3.4 Cohort 1 by the numbers ⭐

> - **12** Searchers
> - **6** Acquisitions / Entrepreneurial Ventures
> - **4** Closed Acquisitions by Members
> - **1** Ground Up Franchise Startup
> - **1** Ground Up Private Healthcare SMB
> - **6** Still Active Searchers
> - **4** Exploring Career Alternatives

> **Strongest proof asset available.** Completely absent from the current build.
> *(Note: 6 + 4 = 10 of 12 accounted for in the last two lines; the 6 ventures overlap. Present as given, don't editorialise.)*

## 3.5 Who it's for

**SearcherBoost is for:**
> - Full-time and/or Seriously Active Searchers in any phase of the journey
> - Self-Funded or Traditional Searchers
> - People actively working deals, building pipelines, or pushing towards LOI and closing

**It's not for:**
> - Browsers still "exploring ETA"
> - People looking for a passive course or one-off download
> - Anyone who isn't ready to show up and do the work

> While you're still exploring ETA, or plan to launch sometime "next year," we still have free resources for you to check out and when the time comes, we'll still be here.

## 3.6 What's The Investment? — ⭐ THE PRICING MODEL

> We understand the plight of the solo Searcher. SearcherBoost is not a cost center. It is an investment in our individual and ecosystem success.

### SFC Basic — Always Free
> **Monthly Virtual Webinars, Newsletter & Local Meetups** — <https://luma.com/sfc>

### SFC Pro — **$99 / month · 3 Month Min.**
> - Dedicated & Facilitated Monthly Accountability Peer Group
> - Weekly Mentor & Expert Led Office Hours
> - Priority LOI Deal Support
> - Curated Industry Based Resources
> - $1,000's of dollars in savings across software products, preferred Deal Team & more!
> - **Access to SFC Premium Events**

### SB Success
> - SearcherBoost + Priority Access and 1:1 Support

> ⚠️ **No price given for SB Success.** → **`TODO-CLIENT`**

**This replaces `$1,499/year` everywhere.**

## 3.7 We are built for team players

> Be prepared to give as much as you get out of SearcherBoost. We require dedicated time commitment, support for your fellow Searchers, coming prepared and driving your own ambitions forward.
>
> We are your Point Guards on the floor, not a done for you service in any capacity. Facilitation, support, authenticity, humility and drive all required.

## 3.8 Success Story: Grania Michel ⭐

> Grania Michel spent well over a year circling deals without momentum.
>
> After joining SearcherBoost, she shifted her mindset, met her deal team and closed **Associated Photo & Imaging** 120 days later.
>
> With support from her peer group and experts, she turned hesitancy into clarity — and now runs the business full-time. Watch her full story →

Has an accompanying photo in the source doc. **First real named testimonial.** → **`TODO-CLIENT`**: video URL + permission to name.

## 3.9 Ready To Launch? — the application flow

> Joining SearcherBoost starts with a **quick application**. Then, we review every application by hand. This keeps the community strong, the feedback sharp, and the conversations real for people who are actively searching.
>
> Once you're shortlisted, we schedule a **20-minute call** — partly to walk you through how the program works, and partly to make sure it's the right fit for both sides.
>
> We'll talk through where you are in your Search, what you're hoping to get out of the community, and any specific support you're looking for right now. From there, if it's a match, we'll get you started and introduce you to the rest of the group.

CTA: **→ Start Your Application**

**Steps:** apply → hand review → shortlist → 20-min call → onboarded & introduced to group

---

# §4 · Client feedback — *Website Feedback - SFC X Caprae*

## 4.1 Liked — keep these

| Element | Note |
|---|---|
| Hero: **Honeycomb "The Wall"** + **Coalition "Warm Classic"** | ⚠️ but **not** the hex photo grid directly below the interactive hex background |
| **Pinned testimonial clippings** | keep the treatment |
| **The Letter** | "adds a more personal feel to the site" |
| **Certified Searcher** | "strong visual element… good value add" — but no structure exists yet |
| **Radial** Community / Searcher Journey | preferred over linear — "cleaner and better shows that people can be at different stages" |
| **Community faces** | like the idea; want a **larger rotating pool (150–200 photos from past events)** instead of a static set, to convey network size |

## 4.2 Honeycomb / hexagon

> "We like the honeycomb as part of the SFC look, but we think there is **too much of it** right now. We would use it more as an **accent** instead of having it in every section."

## 4.3 To improve

- Top section must keep **the main message as the focus** — faces and honeycomb should not compete with it
- Radial community section should be **easier to understand at first glance**
- Partner section **feels busy** — simplify logo presentation, **stop putting everything in hexagons**

## 4.4 Must update

- ❌ **"All our events are free" is not accurate.** There are free meetups and networking events, **plus exclusive events (Deal Team Days, Capital Forum) and office hours.**
- Some **partner logos and names are outdated** — client will provide list once structure is finalised
- **Free and discounted resources must be represented** somewhere on the site

---

# §5 · Conflicts, resolved

| # | Topic | Code says | Truth says | Resolution |
|---|---|---|---|---|
| 1 | Price | $1,499 / year | **$99/month, 3-mo min** (SFC Pro) | Notion wins. Purge $1,499. |
| 2 | Tiers | 1 paid tier | **3 tiers**: Basic (free) / Pro ($99mo) / SB Success | Notion wins. Rebuild pricing section. |
| 3 | Events cost | "75 events. All free." / "Free, forever" | Free meetups + **paid exclusive events** + office hours | Feedback + Notion win. Purge all 14 "free" claims; rewrite as tiered. |
| 4 | Accountability cadence | "twice-monthly" | **Monthly** | Notion wins. |
| 5 | Cohort size | "six people" | Cohort 1 = **12 Searchers** | Notion wins. Drop the "six people" motif entirely — it recurs in `S.boost`, `PROBLEMS`, `SUPPORTS`, `TST`, B3 trio. |
| 6 | Community channel | "Private WhatsApp" | **"Private Community"** (platform unnamed) | Notion wins — say "private community" unless client confirms platform. |
| 7 | Tagline | "Don't search alone." | **"Don't search in isolation. Search with us."** | Live site wins for canonical phrasing; "Don't search alone" may survive as a hero variant. **`TODO-CLIENT`** |
| 8 | Testimonials | 6 invented, anonymous | **Grania Michel** real + named | Lead with Grania. Keep pinned-clipping *treatment* (client liked it), replace contents. |
| 9 | Stats | 3,000 / 75 / 200 | Live site shows placeholders; **Cohort 1 numbers** are real | Use Cohort 1 as primary proof. Re-verify the big three. **`TODO-CLIENT`** |
| 10 | Product name | "SearcherBoost" | Notion uses **both** "SearcherBoost" *and* "SFC Pro"; "SB Success" is "SearcherBoost + …" | **Unresolved. `TODO-CLIENT` — blocking.** |
| 11 | Mentorship | "Operator mentorship — people who have already closed" | Pro tier says "Weekly **Mentor** & Expert Led Office Hours" | Mentorship exists but as part of office hours, not a separate perk. Reword. |
| 12 | Resources | "resource wiki: LOIs, QoE scopes, lender lists" | "living documents. Deal memos. Post-close onboarding plans. Diligence workflows." + **$1,000s in savings** | Notion wins — richer and includes the discounts angle client asked for. |

---

# §6 · Reconciled page structure

Proposed section spine. Each row: what it says, where it comes from, status.

| # | Section | Content source | Status |
|---|---|---|---|
| 1 | **Hero** — message-first, honeycomb as accent only | Live §2.1 + feedback §4.1/§4.3 | ✅ ready |
| 2 | **The problem** — "the grind is real" | Live §2.2 + code §1.6 rows 1–2 | ✅ ready |
| 3 | **Who it's for / not for** | Notion §3.5 | ✅ ready — new section |
| 4 | **What you get** — 6 member benefits | Notion §3.2 | ⚠️ "Getting Started" body missing |
| 5 | **Why it works** | Notion §3.3 | ✅ ready |
| 6 | **Proof** — Cohort 1 numbers | Notion §3.4 | ✅ ready — new, strongest asset |
| 7 | **Success story** — Grania Michel | Notion §3.8 | ⚠️ needs video URL + permission |
| 8 | **Membership tiers** — Basic / Pro / SB Success | Notion §3.6 | ⚠️ SB Success price missing |
| 9 | **Events** — free vs premium, real names | §2.5, §2.9, feedback §4.4 | ⚠️ needs exact free/paid split |
| 10 | **Resources** — free + discounted | Notion §3.2, live §2.6, feedback §4.4 | ✅ ready — new section |
| 11 | **Community faces** — rotating 150–200 | Feedback §4.1 | ⛔ blocked on photos |
| 12 | **Searcher journey** — radial only, clearer | Code §1.7 + feedback §4.1/§4.3 | ✅ ready (fix cadence labels) |
| 13 | **Certified Searcher** — "in development" | Code §1.10 + feedback §4.1 | ⚠️ keep placeholder? |
| 14 | **Team players** commitment note | Notion §3.7 | ✅ ready |
| 15 | **Partners** — plain logos, no hexagons | Feedback §4.3/§4.4 | ⛔ blocked on new list |
| 16 | **Apply** — application → review → 20-min call | Notion §3.9 | ✅ ready — new section |
| 17 | **Footer** | Live §2.8 + code §1.12 | ✅ ready |

**Buildable now (11 of 17):** 1, 2, 3, 5, 6, 10, 12, 14, 16, 17, and 4/8/9 with TODO markers.
**Hard-blocked (2):** 11 (photos), 15 (logo list).

---

# §7 · Open questions for the client

Ordered by how much they block.

## Blocking

1. **Naming.** Is the paid product called **SearcherBoost** or **SFC Pro**? The Notion doc uses both. And what is **"SB Success"** properly called? Which names go on the site?
2. **SB Success pricing** — no price in the doc. What is it, and what exactly does "Priority Access and 1:1 Support" include beyond Pro?
3. **The free / paid event split.** For each event type — free-to-anyone, paid ticket, or Pro-members-only?
   - Monthly virtual webinars
   - Local meetups
   - Monthly panels
   - Networking events
   - **ETA Deal Team Day** (NYC, Miami)
   - **ETA Capital Forum / Capital & Coworking Day**
   - Office hours
   - What does "Access to SFC Premium Events" get a Pro member — free entry, or discounted?
4. **Updated partner logo + name list** (client already offered this once structure is settled). Blocks section 15.

## Needed soon

5. **Stats.** Are **3,000+ network / 75+ events / 200+ partners** still accurate as of 2026? Live site shows placeholders.
6. **"Getting Started"** — the Notion section duplicates "Tactical Support". What should it actually say?
7. **Grania Michel** — cleared to publish her name and **Associated Photo & Imaging**? Link for "Watch her full story"?
8. **Member photos** — do you have 150–200 usable event photos, and are attendees cleared for their faces to appear publicly? Blocks section 11.

## Lower priority

9. **Certified Searcher** — keep on the page as an "in development, not yet issued" concept, or hold it until criteria exist? (Current criteria on the page are placeholders we wrote.)
10. **Tagline** — canonical line is "Don't search in isolation. Search with us." Should hero variants still use "Don't search alone"?
11. **Private community platform** — WhatsApp, Slack, Circle, something else? Or keep it generic?
12. **Cohort 1** — is Cohort 2 running / open? Any numbers to add?
13. **Testimonials** — beyond Grania, any other members cleared to be quoted by name? (All 6 quotes currently on the site are placeholders written to your tone, not real.)

---

# §8 · Copy bank — approved phrases

Verbatim lines from truth sources, safe to use.

**Positioning**
- "Empowering Acquisition Entrepreneurs"
- "Don't search in isolation. Search with us."
- "Join a thriving community of searchers, operators, investors, and advisors building the future of small business acquisition."
- "Get the Network That Moves You Forward."
- "Since 2020, SFC has been on a mission to support the ETA Ecosystem with educational and networking events."

**Problem**
- "We Get It—The Grind is Real"
- "Searching for the right business is isolating, overwhelming, and resource-intensive. Long hours, constant uncertainty, and doing it alone—it's exhausting. But it doesn't have to be."

**Product**
- "Our #1 Goal Is Providing The Support You Will Need to Successfully Acquire & Operate"
- "SearcherBoost is the byproduct of years of Event and Community based support from Search Fund Coalition"
- "accountability, perspective, and timely feedback. Not once a quarter. Not after a crisis. But week by week"
- "Sometimes, all it takes is a five-minute conversation to change the direction of your Search."
- "We are here to drive successful outcomes."
- "signal > spam"
- "We're not gonna 'hustle culture' you."
- "living documents. Deal memos. Post-close onboarding plans. Diligence workflows. All built by those who are in the game, not theory writers."
- "SearcherBoost is not a cost center. It is an investment in our individual and ecosystem success."

**Culture / tone**
- "WE ARE BUILT FOR TEAM PLAYERS"
- "We are your Point Guards on the floor, not a done for you service in any capacity."
- "Be prepared to give as much as you get out of SearcherBoost."

**Brand heritage** (from the build — founder-sourced, still valid)
- "'Coalition' means a collective of experts who come together for actionable good."
- "It's always been about us, not me."
- "Why hexagons: they tile without gaps, which is a reasonable thing for a coalition to be made of."

**CTAs in use**
- "Join" · "Join Now" · "Apply Now" · "Ready To Join?" · "→ Start Your Application"

---

# §9 · Do not say

Purge these — factually wrong:

- ❌ "$1,499 / year" → **$99/month, 3-month minimum**
- ❌ "75 events. All free." / "All free" / "Free, forever" / "none paywalled"
- ❌ "The free events are the front door and always will be"
- ❌ "Free, as all 75 have been"
- ❌ "Cohorts open twice a year" *(unverified — Notion describes rolling applications)*
- ❌ "twice-monthly accountability groups" → **monthly**
- ❌ "six people" as cohort size → Cohort 1 was **12**
- ❌ "Private WhatsApp" → **"private community"** until confirmed
- ❌ Any invented testimonial presented as real
- ❌ Certified Searcher criteria presented as final
