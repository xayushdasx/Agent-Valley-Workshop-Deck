// Agent Valley Workshop scroll deck content
const SECTIONS = [
  {
    id: 'hero',
    type: 'hero',
    title: 'How to Start a Business Using Only AI',
    subtitle: 'The Builder\'s Playbook: From Zero to First $$$',
    meta: '<span class="hero-pill hero-pill-primary">Live AI Business Workshop</span><span class="hero-pill hero-pill-secondary">No coding experience needed</span>',
    instructor: `<div class="hero-instructor-card">
      <img class="hero-instructor-avatar hero-instructor-avatar--photo" src="assets/instructor-varun-mayya.png" alt="Varun Mayya" />
      <div class="hero-instructor-text">
        <p class="hero-instructor-name">Varun Mayya</p>
        <p class="hero-instructor-role">Founder of Aeos Group, Avalon Labs</p>
        <br>
        <p class="hero-instructor-cred">"Top 40 AI &amp; Machine Learning influencers on Instagram"</p>
      </div>
    </div>`,
    body: `<div class="hero-body">
      <p class="hero-tagline">A live, execution-focused workshop that takes you from idea to a real, revenue-ready business.</p>
      <div class="hero-cta-row">
        <div class="hero-banner">
          <span class="hero-banner-text">Build a business generating over ₹1L revenue within 3 weeks of the workshop and get the course fee refunded.</span>
        </div>
      </div>
    </div>`,
    image: 'assets/c__Users_ayush_AppData_Roaming_Cursor_User_workspaceStorage_db3d295a4054cea46d6a9cd27a99a96e_images_image-13200e1e-a45e-49bc-a778-b5a1acc6265f.png'
  },
  {
    id: 'why',
    type: 'narrow',
    label: 'Why this workshop',
    title: 'Tools are everywhere. Building is not.',
    body: `<p>There are thousands of AI courses. They teach you what to click. They don't teach you how to ship, who to sell to, or how to get paid. This workshop is different: you leave with a concrete plan and a business that's already started.</p>`,
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80'
  },
  {
    id: 'trainer',
    type: 'default',
    label: 'Your trainer',
    title: 'Know your trainer: Varun Mayya',
    body: `<p><strong>Co Founder of Aeos Group, Avalon Labs</strong></p>
    <p>1M+ users reached | 100M views/month | Built with AI and a lean team.</p>
    <p>He didn't take a course on building with AI. He just built, and figured it out faster than anyone watching.</p>
    <p>From shipping AI products from scratch to scaling content to 100M monthly views without a traditional team or budget, Varun has done exactly what this workshop teaches — not in theory, but in practice, repeatedly and in public.</p>`,
    image: 'assets/varun-mayya-banner.png'
  },
  {
    id: 'roadmap',
    type: 'default',
    label: 'Roadmap',
    title: 'What we cover',
    body: `<div class="roadmap-row">
      <div class="roadmap-card">
        <div class="roadmap-card-head">
          <div class="roadmap-card-pill">1</div>
          <h3 class="roadmap-card-title">Mindset and market reality</h3>
        </div>
        <p class="roadmap-card-body">Clarify what is really changing in the AI economy, where costs are falling, and why this decade favours small, fast teams.</p>
      </div>
      <div class="roadmap-card">
        <div class="roadmap-card-head">
          <div class="roadmap-card-pill">2</div>
          <h3 class="roadmap-card-title">Idea generation and validation</h3>
        </div>
        <p class="roadmap-card-body">Generate a wide set of ideas, stress-test them with real people, and select one opportunity with clear demand and willingness to pay.</p>
      </div>
      <div class="roadmap-card">
        <div class="roadmap-card-head">
          <div class="roadmap-card-pill">3</div>
          <h3 class="roadmap-card-title">AI tool stack and systems</h3>
        </div>
        <p class="roadmap-card-body">Design a founder stack for thinking, content, product, automation, and sales so that most of the work is handled by systems, not you.</p>
      </div>
      <div class="roadmap-card">
        <div class="roadmap-card-head">
          <div class="roadmap-card-pill">4</div>
          <h3 class="roadmap-card-title">Build and launch the MVP</h3>
        </div>
        <p class="roadmap-card-body">Use AI-native builders to release a usable first version in weeks, then ship it publicly instead of polishing in private.</p>
      </div>
      <div class="roadmap-card">
        <div class="roadmap-card-head">
          <div class="roadmap-card-pill">5</div> <h3 class="roadmap-card-title">Acquire first customers</h3>
        </div>
        <p class="roadmap-card-body">Run a simple outbound and community playbook to win your first paying customers and testimonials you can build on.</p>
      </div>
    </div>`,
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80'
  },
  {
    id: 'economy',
    type: 'default',
    label: 'Mindset & market',
    title: 'The AI economy in numbers',
    body: `<div class="economy-grid">
      <a class="economy-card" href="https://www.bloomberg.com/company/press/generative-ai-to-become-a-1-3-trillion-market-by-2032-research-finds/" target="_blank" rel="noreferrer">
        <div class="economy-card-media" style="background-image:url('https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&q=80');"></div>
        <div class="economy-card-overlay">
          <p class="economy-card-kicker">Market size</p>
          <p class="economy-card-main">$1.3T+</p>
          <p class="economy-card-sub">Generative AI market by 2032 (Bloomberg)</p>
        </div>
      </a>
      <a class="economy-card" href="https://uk.newsroom.ibm.com/ibm-report-ai-to-drive-revenue-by-2030-but-reskilling-and-integration-critical-to-uk-growth" target="_blank" rel="noreferrer">
        <div class="economy-card-media" style="background-image:url('https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=900&q=80');"></div>
        <div class="economy-card-overlay">
          <p class="economy-card-kicker">Adoption</p>
          <p class="economy-card-main">77%</p>
          <p class="economy-card-sub">Executives expecting AI to drive revenue by 2030 (IBM)</p>
        </div>
      </a>
      <a class="economy-card" href="https://privatebank.jpmorgan.com/apac/en/insights/markets-and-investing/ideas-and-insights/how-ai-can-boost-productivity-and-jump-start-growth" target="_blank" rel="noreferrer">
        <div class="economy-card-media" style="background-image:url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80');"></div>
        <div class="economy-card-overlay">
          <p class="economy-card-kicker">Productivity</p>
          <p class="economy-card-main">17.5%</p>
          <p class="economy-card-sub">Extra upside to productivity from AI vs baseline (J.P. Morgan)</p>
        </div>
      </a>
      <a class="economy-card" href="https://www.ishir.com/blog/311300/from-mvp-to-ai-accelerated-product-in-weeks-not-months.htm" target="_blank" rel="noreferrer">
        <div class="economy-card-media" style="background-image:url('https://images.unsplash.com/photo-1518644730709-0835105d9daa?w=900&q=80');"></div>
        <div class="economy-card-overlay">
          <p class="economy-card-kicker">Time to market</p>
          <p class="economy-card-main">Weeks, not months</p>
          <p class="economy-card-sub">From MVP to AI-accelerated product much faster</p>
        </div>
      </a>
    </div>`,
    image: 'https://images.unsplash.com/photo-1551288049-94c73963ddbb?w=800&q=80'
  },
  {
    id: 'cost',
    type: 'default',
    label: 'Cost revolution',
    title: 'Old model vs AI-powered',
    body: `<table>
      <thead><tr><th>Function</th><th>Traditional</th><th>AI-powered</th><th>Tools</th></tr></thead>
      <tbody>
        <tr><td>Market research</td><td>$5,000+</td><td>$20/mo</td><td>Perplexity, Claude</td></tr>
        <tr><td>Brand design</td><td>$3,000+</td><td>$20/mo</td><td>Midjourney, Canva AI</td></tr>
        <tr><td>Website / app</td><td>$10,000+</td><td>$20/mo</td><td>Bolt.new, Cursor, Lovable</td></tr>
        <tr><td>Copywriting</td><td>$2,000+</td><td>$20/mo</td><td>Claude, ChatGPT</td></tr>
        <tr><td>Support</td><td>$3,000/mo</td><td>$50/mo</td><td>AI chatbot + Make</td></tr>
        <tr><td>Sales outreach</td><td>$4,000/mo</td><td>$100/mo</td><td>Apollo + AI</td></tr>
        <tr class="total"><td><strong>Total</strong></td><td><strong>$27,000+</strong></td><td><strong>Under $250/mo</strong></td><td></td></tr>
      </tbody>
    </table>`,
    image: 'https://images.unsplash.com/photo-1554224311-9c8cfecd2c0e?w=800&q=80'
  },
  {
    id: 'case1',
    type: 'case',
    label: 'Case study',
    title: 'Case study: HeadshotPro',
    body: `<p>HeadshotPro shows that one person with the right stack can build a serious AI business.</p>
    <p>Danny Postma spotted demand for affordable professional headshots, used Stable Diffusion API, Stripe, and Vercel, and shipped a working product in about 30 days for under $500.</p>
    <ul>
      <li><strong>$100K</strong> in the first 14 days from a simple audience launch.</li>
      <li><strong>$1M+</strong> in year one and around <strong>$300K MRR</strong> serving more than 100K customers.</li>
      <li>Affiliates now add roughly <strong>$50K+/month</strong> on autopilot.</li>
    </ul>
    <p class="quote">Validate demand, assemble a lean AI stack, launch publicly, and let distribution (SEO, affiliates, audience) do the compounding. That is the playbook attendees can adapt.</p>`,
    image: 'https://images.unsplash.com/photo-1560250097-0b935284e0c2?w=800&q=80'
  },
  {
    id: 'lies',
    type: 'default',
    label: 'Mindset',
    title: 'Three myths that hold people back',
    body: `<div class="myth-list">
      <div class="myth"><span class="myth-num">1</span><span><strong>"I need to learn to code first."</strong> No!!! (Claude Code's creator hasn't coded mannualy since November 2025)</span></div>
      <div class="myth"><span class="myth-num">2</span><span><strong>"I need a unique idea."</strong> Executing fast and right is the KEY (PayTm, Zomato, Ola, all are copied ideas executed fast)</span></div>
      <div class="myth"><span class="myth-num">3</span><span><strong>"The market is saturated."</strong> Nothing is Saturated if you have a clear MOAT (There are 95 quick commerce companies in India)</span></div>
    </div>`,
    image: 'https://images.unsplash.com/photo-1517245389072-0b2bb7499e9a?w=800&q=80'
  },
  {
    id: 'idea-framework',
    type: 'narrow',
    label: 'Idea generation',
    title: 'Start with the problem, not the tool',
    body: `<p>Do not start with tools. Start by asking <strong class="accent">"Who has a painful, expensive, repetitive problem?"</strong></p>
    <ol>
    <br>
      <li><strong>Problem</strong>: Painful, frequent, and people already pay to solve it (skim through Reddit)</li>
      <li><strong>Audience</strong>: who has it and can afford a solution</li>
      <li><strong>Solution</strong>: which AI tool or workflow solves it</li>
      <li><strong>Validate</strong>: test with real people before building</li>
    </ol>`,
    image: 'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=800&q=80'
  },
  {
    id: 'models',
    type: 'default',
    label: 'Business models',
    title: 'Five proven AI business models (by speed to revenue)',
    body: `<table>
      <thead><tr><th>Model</th><th>First revenue</th><th>Monthly potential</th><th>Difficulty</th></tr></thead>
      <tbody>
        <tr class="difficulty-row-easy"><td>AI-enhanced freelancing</td><td>1–2 weeks</td><td>₹50K–₹3L</td><td class="difficulty difficulty-easy">Easy</td></tr>
        <tr class="difficulty-row-medium"><td>AI service agency</td><td>2–4 weeks</td><td>₹1L–₹5L</td><td class="difficulty difficulty-medium">Medium</td></tr>
        <tr class="difficulty-row-medium"><td>AI content business</td><td>4–6 weeks</td><td>₹30K–₹2L</td><td class="difficulty difficulty-medium">Medium</td></tr>
        <tr class="difficulty-row-hard"><td>AI-powered product (micro-SaaS)</td><td>4–8 weeks</td><td>₹50K–₹10L</td><td class="difficulty difficulty-hard">Hard</td></tr>
        <tr class="difficulty-row-hard"><td>AI automation consulting</td><td>2–4 weeks</td><td>₹2L–₹8L</td><td class="difficulty difficulty-hard">Hard</td></tr>
      </tbody>
    </table>`,
    image: 'https://images.unsplash.com/photo-1551288049-94c73963ddbb?w=800&q=80'
  },
  {
    id: 'exercise',
    type: 'default',
    label: 'Live exercise',
    title: 'Idea generation with Claude',
    body: `<p>Use this prompt live and run the exercise with the audience:</p>
    <pre class="code-block">You are a startup coach at a live workshop called "How to Start a Business Using Only AI."

A participant just walked in. They have:
- Skills: [SKILLS]
- Interests: [INTERESTS]
- Time available: [HOURS] hours per week
- Budget: $0
- No team, no coding skills

Generate 3 specific AI-powered business ideas tailored to them.

For each idea, give me:
1. Business name
2. What problem it solves and who pays for it
3. Which AI tools they'd use to run it
4. How they'd get their first customer this week
5. Realistic monthly revenue potential

Keep it practical. No fluff. These should be startable in 7 days or less.</pre>`,
    image: 'https://images.unsplash.com/photo-1517694222120-7f010c4d8f2e?w=800&q=80'
  },
  {
    id: 'validation',
    type: 'default',
    label: 'Validation',
    title: 'The 48-Hour Validation Test',
    body: `<p>Before you build anything, find out if people will actually pay.</p>
    <p><strong>Hour 0–4: Write the offer.</strong> One sentence: "I help [specific person] achieve [specific outcome] using [AI-powered method]." The more specific, the better. Use Claude to write and stress-test it.</p>
    <p><strong>Hour 4–12: Put it in front of real people.</strong> Three channels at once: (1) Two communities where your customer already hangs out. (2) 20 direct messages — personalized, one question, watch the signal. (3) Warm intros — ask 3 people who trust you: "Would you or someone you know pay for this?"</p>
    <p><strong>Hour 12–48: Read the room.</strong> 3+ replies saying "yes," "tell me more," or "how does this work?" → green light, move forward. Fewer than 3 → sharpen the sentence and rerun. Someone asks "how do I pay?" → that's your start date.</p>`,
    image: 'https://images.unsplash.com/photo-1586281380349-632531db8ed?w=800&q=80'
  },
  {
    id: 'case2',
    type: 'case',
    label: 'Case study',
    title: 'Imagined with AI: AI Portraits from Zero to $54K/year Solo',
    body: `<p>Solo founder launched an AI portrait generator using free tools—no coding team needed.</p>
    <p><strong>The Simple Start.</strong> Freelance dev Sabatino experimented with Google Colab (free) during a NYC trip. Paired it with his girlfriend's idea: AI-generated portraits from selfies. Built MVP landing page in days using existing Stable Diffusion—no custom AI built. Validated via beta feedback before launch.</p>
    <p><strong>Explosive Launch.</strong> Posted on Product Hunt: sold first portraits in 24 hours. Scaled to customers in 25+ countries, generating 234K+ unique images. Now at $54K/year revenue via one-time purchases. All automated, no hires.</p>
    <table>
      <thead><tr><th>Metric</th><th>Result</th></tr></thead>
      <tbody>
        <tr><td>Build Time</td><td>Days</td></tr>
        <tr><td>Time to Revenue</td><td>24 hours</td></tr>
        <tr><td>Customers</td><td>Global, 25+ countries</td></tr>
        <tr><td>Startup Cost</td><td>~$0 (free Google Colab and no team)</td></tr>
      </tbody>
    </table>
    <p class="quote">Workshop proof: one person, free tools, no code—still $54K/year.</p>`,
    image: 'https://images.unsplash.com/photo-1561070791-6736b2b8c2e2?w=800&q=80'
  },
  {
    id: 'layers',
    type: 'default',
    label: 'AI stack',
    title: 'AI in layers (not just tools)',
    body: `<ul>
      <li><strong>Level 1: Chatbots</strong> (ChatGPT, Claude). Conversations and content.</li>
      <li><strong>Level 2: Tools</strong> (Midjourney, Canva, Descript). Specific tasks, faster.</li>
      <li><strong>Level 3: Workflows</strong> (Make + AI). Multi-step automation.</li>
      <li><strong>Level 4: Agents</strong> (custom GPTs). Work on complex tasks independently.</li>
    </ul>
    <p class="quote">Most people stay at Level 1. Real businesses are built at 3 and 4.</p>`,
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80'
  },
  {
    id: 'stack',
    type: 'default',
    label: 'Tool stack',
    title: 'Founder stack by function',
    body: `<div class="stack-rows">
      <div class="stack-row" data-stack-key="thinking">
  <button class="stack-row-header stack-row-toggle" type="button">
    <span class="stack-row-title">Thinking</span>
    <span class="stack-row-chevron" aria-hidden="true">▾</span>
  </button>
  <div class="stack-row-body">
    <p class="stack-row-label">Your strategy / research copilots:</p>
    <ul class="stack-row-tools">
      <li><strong>Claude</strong>: deep thinking and long-form reasoning</li>
      <li><strong>ChatGPT</strong>: fast drafts and ideation</li>
      <li><strong>Perplexity</strong>: research with live web context</li>
      <li><strong>NotebookLM</strong>: question-and-answer on your own documents</li>
    </ul>
  </div>
</div>

<div class="stack-row" data-stack-key="content">
  <button class="stack-row-header stack-row-toggle" type="button">
    <span class="stack-row-title">Content</span>
    <span class="stack-row-chevron" aria-hidden="true">▾</span>
  </button>
  <div class="stack-row-body">
    <p class="stack-row-label">For posts, scripts, and short-form video:</p>
    <ul class="stack-row-tools">
      <li><strong>Claude</strong>: write, rewrite, and refine any format</li>
      <li><strong>Jasper</strong>: marketing copy and brand voice at scale</li>
      <li><strong>Opus Clip</strong>: turn long videos into viral short clips</li>
      <li><strong>Descript</strong>: edit video and audio by editing text</li>
    </ul>
  </div>
</div>

<div class="stack-row" data-stack-key="design">
  <button class="stack-row-header stack-row-toggle" type="button">
    <span class="stack-row-title">Design</span>
    <span class="stack-row-chevron" aria-hidden="true">▾</span>
  </button>
  <div class="stack-row-body">
    <p class="stack-row-label">Brand, visuals, and creative assets:</p>
    <ul class="stack-row-tools">
      <li><strong>Midjourney</strong>: high-quality AI image generation</li>
      <li><strong>Canva AI</strong>: drag-and-drop design with AI built in</li>
      <li><strong>Ideogram</strong>: images with accurate text and typography</li>
      <li><strong>Runway</strong>: generate and edit video with AI</li>
    </ul>
  </div>
</div>

<div class="stack-row" data-stack-key="building">
  <button class="stack-row-header stack-row-toggle" type="button">
    <span class="stack-row-title">Building</span>
    <span class="stack-row-chevron" aria-hidden="true">▾</span>
  </button>
  <div class="stack-row-body">
    <p class="stack-row-label">To ship actual apps and products:</p>
    <ul class="stack-row-tools">
      <li><strong>Bolt.new</strong>: full-stack apps from a single prompt</li>
      <li><strong>Cursor</strong>: AI-powered code editor for real projects</li>
      <li><strong>Lovable</strong>: build and deploy web apps without code</li>
      <li><strong>Replit</strong>: code, run, and host in the browser instantly</li>
    </ul>
  </div>
</div>

<div class="stack-row" data-stack-key="automation">
  <button class="stack-row-header stack-row-toggle" type="button">
    <span class="stack-row-title">Automation</span>
    <span class="stack-row-chevron" aria-hidden="true">▾</span>
  </button>
  <div class="stack-row-body">
    <p class="stack-row-label">For glue between tools and systems:</p>
    <ul class="stack-row-tools">
      <li><strong>Make</strong>: visual workflows that connect any app</li>
      <li><strong>Zapier</strong>: simple automations for non-technical founders</li>
      <li><strong>n8n</strong>: open-source automation you fully control</li>
    </ul>
  </div>
</div>

<div class="stack-row" data-stack-key="sales">
  <button class="stack-row-header stack-row-toggle" type="button">
    <span class="stack-row-title">Sales</span>
    <span class="stack-row-chevron" aria-hidden="true">▾</span>
  </button>
  <div class="stack-row-body">
    <p class="stack-row-label">Prospecting and outbound at scale:</p>
    <ul class="stack-row-tools">
      <li><strong>Apollo</strong>: find and contact verified leads instantly</li>
      <li><strong>Instantly</strong>: cold email at scale with high deliverability</li>
      <li><strong>Lemlist</strong>: personalized outreach with images and video</li>
    </ul>
  </div>
</div>
    </div>`,
    image: 'https://images.unsplash.com/photo-1558494949-ef010b87744a?w=800&q=80'
  },
  {
    id: 'claude',
    type: 'default',
    label: 'Deep dive',
    title: 'Claude as your AI co-founder',
    body: `<ul>
      <li><strong>Strategy:</strong> "Act as a business strategist. Here is my idea. Identify the three biggest risks."</li>
      <li><strong>Market research:</strong> "Analyse competitive landscape for [industry] in India."</li>
      <li><strong>Content:</strong> Long-form, nuanced writing.</li>
      <li><strong>Financials:</strong> "Create a simple P&L for a freelance AI design business."</li>
    </ul>
    <p>Live demo: a real conversation where Claude helps build a business plan.</p>`,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80'
  },
  {
    id: 'nocode',
    type: 'default',
    label: 'Deep dive',
    title: 'Building without code',
    body: `<p><strong>Scenario:</strong> "Build a landing page for an AI resume-writing service, in this session."</p>
    <p><strong>Tool:</strong> Bolt.new or Lovable. <strong>Prompt:</strong> "Modern landing page for ResumeAI: hero, 3 benefits, pricing (₹499 basic, ₹999 premium), testimonials, CTA."</p>
    <p class="quote">Input → AI → working site in minutes. Same result used to cost ₹50K and 2 weeks.</p>`,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80'
  },
  {
    id: 'automation',
    type: 'default',
    label: 'Automation',
    title: 'Workflow example: client onboarding',
    body: `<p>Client fills Google Form → Make.com → CRM + welcome email + Slack + invoice + Notion doc.</p>
    <p>Without automation: 45 min per client. With: zero. At 10 clients/month you save 7.5 hours. At 50, you get a full work week back.</p>`,
    image: 'https://images.unsplash.com/photo-1551288049-94c73963ddbb?w=800&q=80'
  },
  {
    id: 'sprint',
    type: 'default',
    label: 'Launch',
    title: 'The 30-day sprint',
    body: `<p><strong>Week 1, validate:</strong> shortlist three ideas, craft offers, post in three communities, speak with at least 20 potential customers, select one direction.</p>
    <p><strong>Week 2, build the MVP:</strong> create a landing page, delivery system, and three reference examples, then launch to your validation audience.</p>
    <p><strong>Week 3, first customers:</strong> run outreach to 50 prospects, deliver to the first 2–3 clients, collect testimonials, refine the offer.</p>
    <p><strong>Week 4, systematise:</strong> document processes, add automation, publish content, and define the scaling plan.</p>`,
    image: 'https://images.unsplash.com/photo-1484480974693-6d0fd1d755b0?w=800&q=80'
  },
  {
    id: 'mvp-service',
    type: 'default',
    label: 'MVP',
    title: 'Service business: 45-minute sprint',
    body: `<p><strong>0–10 min:</strong> Claude, offer and service description</p>
    <p><strong>10–25 min:</strong> One-page site (Carrd or Bolt.new)</p>
    <p><strong>25–35 min:</strong> Stripe / Razorpay payment link</p>
    <p><strong>35–45 min:</strong> 5 outreach messages with Claude</p>
    <p class="quote">By the end of this workshop you have a live business page. Not just a plan on paper.</p>`,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'
  },
  {
    id: 'mvp-product',
    type: 'default',
    label: 'MVP',
    title: 'Product / SaaS: weekend sprint',
    body: `<p><strong>Friday:</strong> Define product with Claude (features, flow, design spec).</p>
    <p><strong>Saturday:</strong> Build v1 with Bolt.new or Lovable (6–8 hours).</p>
    <p><strong>Sunday:</strong> Test with 5 people, fix critical issues, deploy.</p>
    <p>Example: "AI Study Notes": students paste lecture notes and receive flashcards, summaries, and practice questions. Priced at ₹99 per month, this type of product can reach dozens of users quickly through focused student communities.</p>`,
    image: 'https://images.unsplash.com/photo-1551431009-a205eea27d60?w=800&q=80'
  },
  {
    id: 'case3',
    type: 'case',
    label: 'Case study',
    title: 'Case study: ₹500 to ₹5L',
    body: `<p>3rd year engineering. ₹500 budget. <br> Week 1: Claude research → "AI content for local businesses." <br> Week 2: Carrd + 3 sample posts. <br> Week 3: 15 local businesses, samples on phone. <br> Week 4: 3 clients @ ₹5K/mo = ₹15K. <br> Month 6: 12 clients, ₹5L/mo, 3-person team.</p>
    <p class="quote">She didn't wait for permission. She didn't take another course. She started.</p>`,
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80'
  },
  {
    id: 'pricing',
    type: 'default',
    label: 'Pricing',
    title: 'Don\'t undercharge',
    body: `<table>
      <thead><tr><th>Service</th><th>Beginners charge</th><th>You should charge</th></tr></thead>
      <tbody>
        <tr><td>AI blog post</td><td>₹200</td><td>₹2,000–₹5,000</td></tr>
        <tr><td>AI logo design</td><td>₹500</td><td>₹3,000–₹8,000</td></tr>
        <tr><td>AI chatbot setup</td><td>₹1,000</td><td>₹15,000–₹30,000</td></tr>
        <tr><td>AI social (monthly)</td><td>₹2,000</td><td>₹10,000–₹25,000</td></tr>
      </tbody>
    </table>
    <p class="quote">You charge for the outcome the client gets, not your time.</p>`,
    image: 'https://images.unsplash.com/photo-1554224311-9c8cfecd2c0e?w=800&q=80'
  },
  {
    id: 'customers',
    type: 'default',
    label: 'First customers',
    title: 'First 10 customers without a marketing budget',
    body: `<p><strong>Warm outreach (Days 1–7):</strong> Phone, WhatsApp, LinkedIn. "Do you know anyone who needs [service]? First 5 clients 50% off."</p>
    <p><strong>Cold outreach (Days 7–14):</strong> Apollo → 100 leads. Claude for emails. 20/day × 5 days. 5–10% response → 2–3 clients.</p>
    <p><strong>Community (Days 1–30):</strong> Join 5 communities. 15 min/day helpful. After a week, share what you're building.</p>`,
    image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=800&q=80'
  },
  {
    id: 'outreach',
    type: 'default',
    label: 'Outreach',
    title: 'The outreach message',
    body: `<p>Claude prompt for personalised outreach:</p>
    <pre class="code-block">"Write a cold outreach message to a [target person] who runs a [business type].

I offer [your service]. My tone is [casual / professional / bold].

Do this in order:
1. Open with one specific observation about their business (not a compliment)
2. Name the exact problem that observation points to
3. Show how I fix it — one sentence
4. End with a low-pressure CTA

Under 100 words. No "Hope this finds you well." No "I came across your profile."
Sound like a person, not a pitch deck."</p>`,
    image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800&q=80'
  },
  {
    id: 'content',
    type: 'default',
    label: 'Content',
    title: 'Content as a customer magnet',
    body: `<p><strong>Build in public:</strong> Week 1 "I'm starting…" → Week 2 "First client…" → Week 3 "Behind the scenes" → Week 4 "First month revenue: ₹X."</p>
    <p>Repurpose one post → LinkedIn, thread, carousel, short, status. Claude does the conversions in 15 minutes.</p>`,
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80'
  },
  {
    id: 'case4',
    type: 'case',
    label: 'Case study',
    title: 'Case study: 0 to 50 clients in 90 days',
    body: `<p>"AI-powered pitch decks" for startups. Claude + Canva AI + Gamma. <br> Week 1–2: 30 founders on LinkedIn → 4 clients. <br> Month 1: 8 decks, 2 referrals each. <br> Month 2: 15 clients (half referrals), started posting. <br>  Month 3: semi-viral → inbound. 50 clients. ₹8K/deck × 50 = ₹4L in 90 days. 2 hours per deck (AI did 80%).</p>`,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80'
  },
  {
    id: 'homework',
    type: 'default',
    label: 'Next steps',
    title: 'Do these three things',
    body: `<p><strong>Tonight:</strong> Claude → 10 business ideas. Pick top 3.</p>
    <p><strong>This week:</strong> Validate the top idea. Post in 2 communities. DM 20 potential customers.</p>
    <p><strong>This month:</strong> Build MVP. Get first paying customer. Share your journey.</p>
    <p>QR code → Notion template: 30-day checklist, prompt templates, tool list, outreach templates, revenue sheet.</p>`,
    image: 'https://images.unsplash.com/photo-1586281380349-632531db8ed?w=800&q=80'
  },
  {
    id: 'resources',
    type: 'default',
    label: 'Resources',
    title: 'Where to go next',
    body: `<p><strong>Free tools:</strong> Claude Free, Canva Free, Carrd Free, Make Free, Apollo Free.</p>
    <p><strong>Communities:</strong> IndieHackers, r/SideProject, AI Twitter, Agent Valley.</p>
    <p><strong>Books:</strong> The Lean Startup, $100M Offers, Company of One.</p>
    <p><strong>Follow Agent Valley</strong> for: AI automation deep dives, Claude mastery, building AI agents.</p>`,
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80'
  },
  {
    id: 'close',
    type: 'hero',
    title: 'Two types of people watch this',
    body: `<p>Those who close the tab, feel inspired for 20 minutes, and forget.</p>
    <p><strong class="accent">And those who open Claude right now and start building.</strong></p>
    <p class="cta-line">Which one are you?</p>
    <p class="meta">Agent Valley, with logo, social links, community access, and contact details for Uttam.</p>`,
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&q=85'
  }
];
