// Slide definitions for Agent Valley Workshop Deck
// Each slide: { section, title, subtitle, className, body }
// body: HTML string for .slide-content

const SLIDES = [
  // ========== SECTION A: OPENING (1-4) ==========
  {
    section: 'Opening',
    title: 'How to Start a Business Using Only AI',
    subtitle: 'The Builder\'s Playbook — From Zero to First Revenue',
    className: 'title-slide',
    body: `
      <p class="subtitle">Agent Valley Workshop</p>
      <p class="live-count">Joining 300+ builders today</p>
    `
  },
  {
    section: 'Why This Workshop',
    title: 'There are 10,000 AI courses online. Most teach you tools. None teach you to BUILD.',
    className: '',
    body: `
      <div class="check-item cross"><span class="icon">✕</span> <span><strong>Tool tutorials</strong> — YouTube: free but scattered</span></div>
      <div class="check-item cross"><span class="icon">✕</span> <span><strong>Corporate training</strong> — Coursera/Udemy: structured but theoretical</span></div>
      <div class="check-item cross"><span class="icon">✕</span> <span><strong>Hype workshops</strong> — energetic but shallow</span></div>
      <div class="check-item check"><span class="icon">✓</span> <span><strong>This workshop</strong> — Practical. Founder-focused. You leave with a plan AND a started business.</span></div>
    `
  },
  {
    section: 'Your Trainer',
    title: 'Your Trainer\'s Credibility',
    className: '',
    body: `
      <p>Brief credentials of Uttam / Agent Valley</p>
      <div class="stats-row">
        <div><span class="stat">—</span><br><span class="stat-label">Businesses built</span></div>
        <div><span class="stat">—</span><br><span class="stat-label">Students trained</span></div>
        <div><span class="stat">—</span><br><span class="stat-label">AI systems deployed</span></div>
      </div>
      <p><strong class="accent">"We don't just teach AI. We build with it every day."</strong></p>
    `
  },
  {
    section: 'Roadmap',
    title: 'Workshop Roadmap & Rules',
    className: '',
    body: `
      <ul class="phase-list">
        <li><span class="phase-icon">🧠</span><span class="phase-text"><strong>Mindset & Market Reality</strong><br>Understand the AI economy and cost revolution</span></li>
        <li><span class="phase-icon">💡</span><span class="phase-text"><strong>Idea Generation & Validation</strong><br>Find problems worth solving</span></li>
        <li><span class="phase-icon">🛠️</span><span class="phase-text"><strong>AI Tool Stack & Systems</strong><br>Tools organized by business function</span></li>
        <li><span class="phase-icon">🚀</span><span class="phase-text"><strong>Build & Launch Framework</strong><br>30-day sprint and MVP playbook</span></li>
        <li><span class="phase-icon">👥</span><span class="phase-text"><strong>First Customers Playbook</strong><br>Get paying customers with zero budget</span></li>
      </ul>
      <p><strong>Rules:</strong> Cameras on. Take notes. Ask questions. Implement TODAY.</p>
    `
  },
  // ========== SECTION B: MINDSET (5-8) ==========
  {
    section: 'Mindset & Market',
    title: 'The AI Economy — What\'s Actually Happening',
    className: '',
    body: `
      <ul>
        <li>AI market projected to reach <strong class="accent">$1.8 trillion by 2030</strong> (Bloomberg Intelligence)</li>
        <li><strong>77% of businesses</strong> are either using or exploring AI (IBM Global AI Adoption Index)</li>
        <li>Solopreneur economy growing <strong>3× faster</strong> since AI tools became mainstream</li>
        <li>Average time to launch a new product: <strong>6 months → 6 weeks</strong> with AI</li>
      </ul>
    `
  },
  {
    section: 'Cost Revolution',
    title: 'The Cost Revolution — Old Model vs. AI-Powered',
    className: '',
    body: `
      <table>
        <thead><tr><th>Business Function</th><th>Traditional Cost</th><th>AI-Powered Cost</th><th>Tool</th></tr></thead>
        <tbody>
          <tr><td>Market Research</td><td>$5,000+</td><td>$20/mo</td><td>Perplexity, Claude</td></tr>
          <tr><td>Brand Design</td><td>$3,000+</td><td>$20/mo</td><td>Midjourney, Canva AI</td></tr>
          <tr><td>Website/App</td><td>$10,000+</td><td>$20/mo</td><td>Bolt.new, Cursor, Lovable</td></tr>
          <tr><td>Copywriting</td><td>$2,000+</td><td>$20/mo</td><td>Claude, ChatGPT</td></tr>
          <tr><td>Customer Support</td><td>$3,000/mo</td><td>$50/mo</td><td>AI chatbot + Make.com</td></tr>
          <tr><td>Sales Outreach</td><td>$4,000/mo</td><td>$100/mo</td><td>Apollo + AI</td></tr>
          <tr><td><strong>Total</strong></td><td><strong>$27,000+</strong></td><td><strong>Under $250/mo</strong></td><td></td></tr>
        </tbody>
      </table>
    `
  },
  {
    section: 'Case Study',
    title: 'Case Study #1 — Danny Postma (HeadshotPro)',
    className: 'case-study',
    body: `
      <p>Solo founder, no team — built AI headshot generator.</p>
      <ul>
        <li><strong class="accent">Revenue:</strong> $1M+ in first year</li>
        <li><strong>Stack:</strong> Stable Diffusion API, Stripe, Vercel</li>
        <li><strong>Total startup cost:</strong> Under $500</li>
      </ul>
      <p class="accent">"He didn't build AI. He PACKAGED existing AI for a specific audience willing to pay."</p>
    `
  },
  {
    section: 'Mindset',
    title: 'The Three Lies Holding You Back',
    className: '',
    body: `
      <div class="check-item cross"><span class="icon">✕</span> <span><strong>Lie 1:</strong> "I need to learn to code first" → <span class="accent">Truth:</span> No-code AI tools can build production-ready products</span></div>
      <div class="check-item cross"><span class="icon">✕</span> <span><strong>Lie 2:</strong> "I need a unique idea" → <span class="accent">Truth:</span> Execution on existing ideas with AI = competitive advantage</span></div>
      <div class="check-item cross"><span class="icon">✕</span> <span><strong>Lie 3:</strong> "The market is saturated" → <span class="accent">Truth:</span> 95% of businesses haven't adopted AI yet. You're early.</span></div>
    `
  },
  // ========== SECTION C: IDEA GENERATION (9-13) ==========
  {
    section: 'Idea Framework',
    title: 'The Idea Framework',
    className: '',
    body: `
      <p>Don't start with "What AI tool should I use?"<br>Start with <strong class="accent">"Who has a painful, expensive, repetitive problem?"</strong></p>
      <ol>
        <li><strong>Identify a PROBLEM</strong> — painful + frequent + people already pay to solve it</li>
        <li><strong>Identify the AUDIENCE</strong> — who has this problem + can afford a solution</li>
        <li><strong>Apply the AI SOLUTION</strong> — which AI tool or workflow solves this</li>
        <li><strong>Test with REAL PEOPLE</strong> — validate before building</li>
      </ol>
    `
  },
  {
    section: 'Business Models',
    title: '5 Proven AI Business Models (Ranked by Speed to Revenue)',
    className: '',
    body: `
      <table>
        <thead><tr><th>Model</th><th>First Revenue</th><th>Monthly Potential</th><th>Difficulty</th></tr></thead>
        <tbody>
          <tr><td>1. AI-Enhanced Freelancing</td><td>1-2 weeks</td><td>₹50K-₹3L</td><td>⭐ Easy</td></tr>
          <tr><td>2. AI Service Agency</td><td>2-4 weeks</td><td>₹1L-₹5L</td><td>⭐⭐ Medium</td></tr>
          <tr><td>3. AI Content Business</td><td>4-6 weeks</td><td>₹30K-₹2L</td><td>⭐⭐ Medium</td></tr>
          <tr><td>4. AI-Powered Product (Micro-SaaS)</td><td>4-8 weeks</td><td>₹50K-₹10L</td><td>⭐⭐⭐ Hard</td></tr>
          <tr><td>5. AI Automation Consulting</td><td>2-4 weeks</td><td>₹2L-₹8L</td><td>⭐⭐⭐ Hard</td></tr>
        </tbody>
      </table>
    `
  },
  {
    section: 'Live Exercise',
    title: 'Live Exercise — Idea Generation with Claude',
    className: '',
    body: `
      <p>Real prompt to use live:</p>
      <div class="code-block">I'm a [college student/professional] in [India]. I have a budget of ₹2,000 and 15 hours per week.

Based on these skills: [writing/design/analysis/coding basics]

Give me 10 specific AI-powered business ideas that:
1. Can generate first revenue within 30 days
2. Don't require a team
3. Solve a real problem people already pay for
4. Can be started with AI tools under ₹2,000/month</div>
      <p>Show the actual Claude output live. Have audience do this exercise simultaneously.</p>
    `
  },
  {
    section: 'Validation',
    title: '48-Hour Validation Framework',
    className: '',
    body: `
      <p><strong>Hour 0-4:</strong> Write one-sentence offer using Claude — "I help [person] achieve [outcome] using [AI-powered method]"</p>
      <p><strong>Hour 4-12:</strong> Test in 3 channels — Post in 2 communities, DM 20 potential customers, ask friends for intros</p>
      <p><strong>Hour 12-48:</strong> Evaluate — 3+ "yes" or "tell me more" → Proceed. 0-2 → Pivot. Someone wants to PAY → Start delivering.</p>
    `
  },
  {
    section: 'Case Study',
    title: 'Case Study #2 — AI Freelancer to Agency',
    className: 'case-study',
    body: `
      <p><strong>Vaibhav (India):</strong> Started on Fiverr offering "AI-powered logo design." Midjourney + Canva → 10× faster. Charged ₹3,000/logo (competitors ₹1,000, 3 days). Delivered in 2 hours.</p>
      <p>Month 1: ₹15K → Month 3: ₹60K → Month 6: 2 freelancers, agency. Now ₹3L/month.</p>
      <p class="accent">"Speed + quality = premium pricing. AI gives you both."</p>
    `
  },
  // ========== SECTION D: TOOL STACK (14-18) ==========
  {
    section: 'AI Layers',
    title: 'Understanding AI Layers (Not Just Tools)',
    className: '',
    body: `
      <ul>
        <li><strong>Level 1: AI Chatbots</strong> (ChatGPT, Claude) — conversations, content</li>
        <li><strong>Level 2: AI Tools</strong> (Midjourney, Canva AI, Descript) — specific tasks faster</li>
        <li><strong>Level 3: AI Workflows</strong> (Make.com + AI) — automate multi-step processes</li>
        <li><strong>Level 4: AI Agents</strong> (Custom GPTs) — work independently on complex tasks</li>
      </ul>
      <p class="accent">Most people are stuck at Level 1. Businesses are built at Levels 3 and 4.</p>
    `
  },
  {
    section: 'Tool Stack',
    title: 'The Founder\'s AI Stack — By Business Function',
    className: '',
    body: `
      <p><strong>Thinking:</strong> Claude, ChatGPT, Perplexity, NotebookLM</p>
      <p><strong>Content:</strong> Claude, Jasper, Opus Clip, Descript</p>
      <p><strong>Design:</strong> Midjourney, Canva AI, Ideogram, Runway</p>
      <p><strong>Building:</strong> Bolt.new, Cursor, Lovable, Replit</p>
      <p><strong>Automation:</strong> Make.com, Zapier, n8n</p>
      <p><strong>Sales:</strong> Apollo.io, Instantly.ai, Lemlist</p>
    `
  },
  {
    section: 'Deep Dive',
    title: 'Claude.ai as Your AI Co-Founder',
    className: '',
    body: `
      <ul>
        <li><strong>Strategy:</strong> "Act as a business strategist. Here's my idea... identify the 3 biggest risks."</li>
        <li><strong>Market research:</strong> "Analyze competitive landscape for [industry] in India."</li>
        <li><strong>Content:</strong> Superior long-form, nuanced writing</li>
        <li><strong>Financial modeling:</strong> "Create a simple P&L for a freelance AI design business"</li>
      </ul>
      <p>Live demo: Show a real conversation where Claude helps build a business plan.</p>
    `
  },
  {
    section: 'Deep Dive',
    title: 'Building Without Code',
    className: '',
    body: `
      <p><strong>Scenario:</strong> "Let's build a landing page for an AI resume writing service RIGHT NOW"</p>
      <p><strong>Tool:</strong> Bolt.new or Lovable</p>
      <p><strong>Prompt:</strong> "Build a modern landing page for 'ResumeAI'. Include hero, 3 benefits, pricing (₹499 basic, ₹999 premium), testimonials, CTA."</p>
      <p class="accent">Input → AI generates → Working website in 3 minutes. Would have cost ₹50,000 and 2 weeks with a developer.</p>
    `
  },
  {
    section: 'Automation',
    title: 'Deep Dive — Automation Workflows',
    className: '',
    body: `
      <p><strong>Example: Automated Client Onboarding</strong></p>
      <p>Client fills Google Form → Make.com triggers → CRM + Welcome email + Slack + Invoice + Notion doc.</p>
      <p>Time without automation: 45 min/client. With automation: 0 min.</p>
      <p>At 10 clients/month you save 7.5 hours. At 50 clients: 37.5 hours — almost a full work week.</p>
    `
  },
  // ========== SECTION E: BUILD & LAUNCH (19-23) ==========
  {
    section: 'Launch',
    title: 'The 30-Day Launch Sprint',
    className: '',
    body: `
      <p><strong>Week 1 VALIDATE:</strong> Generate ideas, pick top 3, write offers, post in 3 communities, DM 20 people, pick winner.</p>
      <p><strong>Week 2 BUILD MVP:</strong> Landing page, delivery system, 3 sample deliverables, launch to validation audience.</p>
      <p><strong>Week 3 FIRST CUSTOMERS:</strong> Outreach to 50, deliver to 2-3, collect testimonials, iterate.</p>
      <p><strong>Week 4 SYSTEMATIZE:</strong> Document SOPs, set up automations, create content, plan scaling.</p>
    `
  },
  {
    section: 'MVP Sprint',
    title: 'MVP Building — Service Business (45-Minute Sprint)',
    className: '',
    body: `
      <p><strong>0-10 min:</strong> Claude — offer + service description</p>
      <p><strong>10-25 min:</strong> One-page website (Carrd or Bolt.new)</p>
      <p><strong>25-35 min:</strong> Stripe/Razorpay payment link</p>
      <p><strong>35-45 min:</strong> 5 outreach messages with Claude</p>
      <p class="accent">"By the time this workshop ends, you will have a LIVE business page. Not a plan. A page."</p>
    `
  },
  {
    section: 'MVP Product',
    title: 'MVP Building — Product/SaaS (Weekend Sprint)',
    className: '',
    body: `
      <p><strong>Friday:</strong> Define product with Claude (features, user flow, design spec)</p>
      <p><strong>Saturday:</strong> Build v1 with Bolt.new or Lovable (6-8 hours)</p>
      <p><strong>Sunday:</strong> Test with 5 people, fix critical issues, deploy live</p>
      <p>Example: "AI Study Notes Generator" — paste lecture notes → flashcards, summaries, practice questions. ₹99/mo. 40 users in first month from college WhatsApp groups.</p>
    `
  },
  {
    section: 'Case Study',
    title: 'Case Study #3 — The ₹500 to ₹5L Journey',
    className: 'case-study',
    body: `
      <p><strong>Priya</strong> — 3rd year engineering, ₹500 budget. Week 1: Claude research → "AI content for local businesses." Week 2: Carrd + 3 sample posts. Week 3: 15 local businesses, showed samples on phone. Week 4: 3 clients @ ₹5K/mo = ₹15K. Month 6: 12 clients, ₹5L/mo, 3-person team.</p>
      <p class="accent">"She didn't wait for permission. She didn't take a course. She started."</p>
    `
  },
  {
    section: 'Pricing',
    title: 'Pricing Masterclass — Don\'t Undercharge',
    className: '',
    body: `
      <table>
        <thead><tr><th>Service</th><th>Beginners Charge</th><th>You Should Charge</th></tr></thead>
        <tbody>
          <tr><td>AI blog post</td><td>₹200</td><td>₹2,000-₹5,000</td></tr>
          <tr><td>AI logo design</td><td>₹500</td><td>₹3,000-₹8,000</td></tr>
          <tr><td>AI chatbot setup</td><td>₹1,000</td><td>₹15,000-₹30,000</td></tr>
          <tr><td>AI social (monthly)</td><td>₹2,000</td><td>₹10,000-₹25,000</td></tr>
        </tbody>
      </table>
      <p class="accent">You're charging for the OUTCOME the client receives, not your time.</p>
    `
  },
  // ========== SECTION F: FIRST CUSTOMERS (24-27) ==========
  {
    section: 'First Customers',
    title: 'The First 10 Customers — No Marketing Budget',
    className: '',
    body: `
      <p><strong>Channel 1 — Warm Outreach (Days 1-7):</strong> Phone, WhatsApp, LinkedIn. "Do you know anyone who might need [service]? First 5 clients 50% off."</p>
      <p><strong>Channel 2 — Cold Outreach (Days 7-14):</strong> Apollo.io → 100 leads. Claude for emails. 20/day × 5 days. 5-10% response → 2-3 clients.</p>
      <p><strong>Channel 3 — Community Value (Days 1-30):</strong> Join 5 communities. 15 min/day helpful. After 1 week, share what you're building.</p>
    `
  },
  {
    section: 'Outreach',
    title: 'The Outreach Message Framework',
    className: '',
    body: `
      <p>Using Claude to write personalized outreach:</p>
      <div class="code-block">"Write a cold outreach for [business type]. I offer [service]. Reference something specific about their business, identify a problem, offer a quick win, under 100 words, human not salesy."</div>
      <p>Example: "Hi Dr. Sharma, I noticed your clinic's reviews mention long wait times for confirmations. I help practices set up AI booking that confirms instantly. Free 15-min demo?"</p>
    `
  },
  {
    section: 'Content',
    title: 'Content as a Customer Magnet',
    className: '',
    body: `
      <p><strong>Build in Public:</strong> Week 1 "I'm starting…" → Week 2 "First client…" → Week 3 "Behind-the-scenes delivery" → Week 4 "First month revenue: ₹X."</p>
      <p>Repurpose one post → LinkedIn, Twitter thread, Instagram carousel, YouTube short, WhatsApp status. Claude does all conversions in 15 min.</p>
    `
  },
  {
    section: 'Case Study',
    title: 'Case Study #4 — 0 to 50 Clients in 90 Days',
    className: 'case-study',
    body: `
      <p><strong>Rahul:</strong> "AI-powered pitch decks" for startups. Claude + Canva AI + Gamma. Week 1-2: 30 founders on LinkedIn → 4 clients. Month 1: 8 decks, 2 referrals each. Month 2: 15 clients (half referrals), started posting. Month 3: semi-viral → inbound. 50 clients. ₹8K/deck × 50 = ₹4L in 90 days. 2 hours per deck (AI did 80%).</p>
    `
  },
  // ========== SECTION G: CLOSING (28-30) ==========
  {
    section: 'Homework',
    title: 'Your Homework — Not Optional',
    className: '',
    body: `
      <p class="emphasis">"If you leave without doing these 3 things TODAY, you wasted your time."</p>
      <p><strong>TONIGHT:</strong> Claude → 10 business ideas. Pick top 3.</p>
      <p><strong>THIS WEEK:</strong> Validate top idea. Post in 2 communities. DM 20 potential customers.</p>
      <p><strong>THIS MONTH:</strong> Build MVP. Get first paying customer. Share your journey.</p>
      <p>QR code → Free Notion template: 30-day checklist, prompt templates, tool database, outreach templates, revenue sheet.</p>
    `
  },
  {
    section: 'Resources',
    title: 'Resources',
    className: '',
    body: `
      <p><strong>Free tools:</strong> Claude Free, Canva Free, Carrd Free, Make.com Free, Apollo Free</p>
      <p><strong>Communities:</strong> IndieHackers, r/SideProject, AI Twitter, Agent Valley Community</p>
      <p><strong>Books:</strong> The Lean Startup, $100M Offers, Company of One</p>
      <p><strong>Follow Agent Valley</strong> for: AI Automation Deep Dive, Claude Mastery, Building AI Agents</p>
    `
  },
  {
    section: 'Close',
    title: 'There are two types of people watching this:',
    className: 'title-slide',
    body: `
      <p>Those who will close this tab, feel inspired for 20 minutes, and forget about it.</p>
      <p><strong class="accent">Those who will open Claude.ai RIGHT NOW and start building.</strong></p>
      <p style="margin-top:2rem; font-size:1.1rem;">Which one are you?</p>
      <p class="subtitle" style="margin-top:2rem;">Agent Valley — Logo, social links, community QR — Uttam's contact</p>
    `
  }
];
