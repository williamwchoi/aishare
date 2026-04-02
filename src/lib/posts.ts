import { Post } from "./types";

export const posts: Post[] = [
  {
    slug: "summarize-emails-with-chatgpt",
    title: "How I Use ChatGPT to Summarize 50+ Emails Every Morning",
    summary:
      "A simple prompt that saves me 30 minutes each day by turning a flooded inbox into a clear action list.",
    body: `## The Problem

I get 50-80 emails overnight. Reading each one takes forever, and I kept missing important ones buried between newsletters and notifications.

## The Solution

Every morning, I forward my unread emails to ChatGPT (via the Gmail integration) and use this prompt:

\`\`\`
Review these emails and create:
1. A priority list of emails that need a response today
2. A one-line summary of each email
3. Any deadlines or action items mentioned
4. Emails I can safely archive
\`\`\`

## How It Works

1. **Open ChatGPT** and start a new chat
2. **Copy-paste** the email contents (or use the Gmail plugin if you have Plus)
3. **Paste the prompt** above
4. **Review the summary** — it takes about 2 minutes to scan vs. 30+ minutes reading everything

## Results

- Went from **30+ minutes** of email triage to **5 minutes**
- Haven't missed an important email in 3 months
- My stress levels in the morning dropped significantly

## Pro Tips

- Add "Flag anything that seems urgent" to catch time-sensitive items
- You can customize the prompt for your industry — add things like "highlight any client emails" or "flag any invoices"
- Works great with Claude too — I actually prefer Claude for longer email threads because it handles context better`,
    formatType: "guide",
    difficulty: "beginner",
    domain: "productivity",
    aiTools: ["chatgpt"],
    tags: ["email", "morning-routine", "time-saving"],
    author: { name: "Sarah K.", avatar: "" },
    upvotes: 247,
    comments: 34,
    publishedAt: "2026-03-28",
  },
  {
    slug: "claude-weekly-meal-planning",
    title: "I Let Claude Plan All My Meals for the Week (and It Actually Works)",
    summary:
      "Give Claude your dietary preferences, budget, and schedule — get a full week of meals with a grocery list.",
    body: `## Why I Tried This

Meal planning was the bane of my existence. Every Sunday I'd stare at the fridge for 20 minutes, give up, and order DoorDash. I decided to see if AI could do better.

## My Prompt

\`\`\`
I need a meal plan for the week. Here's what I need:

- 2 adults, budget around $120/week
- I'm dairy-free, my partner eats everything
- We have about 30 minutes for dinner on weekdays
- We like Asian and Mexican food
- We already have rice, pasta, basic spices, and olive oil

Please create:
1. A Monday-Sunday dinner plan
2. 3 easy lunch ideas I can meal prep on Sunday
3. A consolidated grocery list organized by store section
4. Any prep I can do on Sunday to save time during the week
\`\`\`

## What I Got Back

Claude gave me a detailed plan with recipes that actually made sense together — using leftover chicken from Monday in Wednesday's stir fry, for example. The grocery list was organized by produce, protein, pantry, and frozen sections.

## Tips for Better Results

- **Be specific about constraints** — time, budget, dietary needs, what you already have
- **Ask for ingredient overlap** — reduces waste and cost
- **Iterate** — if you don't like something, just say "swap out Thursday for something with shrimp"
- **Save your best plans** — I keep a note with my top 4 weekly plans and rotate them

## The Impact

- Grocery bill dropped from ~$180 to ~$110/week
- We eat out 70% less
- Sunday meal prep takes about 1 hour with Claude's instructions`,
    formatType: "guide",
    difficulty: "beginner",
    domain: "personal",
    aiTools: ["claude"],
    tags: ["meal-planning", "cooking", "budget"],
    author: { name: "Mike T.", avatar: "" },
    upvotes: 189,
    comments: 42,
    publishedAt: "2026-03-25",
  },
  {
    slug: "midjourney-product-photography",
    title: "Creating Product Photos with Midjourney That Look Like Studio Shots",
    summary:
      "How a small Etsy seller replaced $500 product photography with AI-generated images that increased sales by 40%.",
    body: `## Background

I sell handmade candles on Etsy. Professional product photography was costing me $500 per collection, and I launch new scents every month. I started experimenting with Midjourney and the results were game-changing.

## The Process

### Step 1: Take a Basic Photo
Take a simple, well-lit photo of your product on a white background. Phone camera is totally fine.

### Step 2: Use Midjourney's Image Reference
Upload your photo and use this prompt structure:

\`\`\`
[your product image] elegant product photography of a handmade candle,
warm ambient lighting, marble surface, eucalyptus leaves scattered around,
soft bokeh background, editorial style, 4k --ar 4:5 --stylize 200
\`\`\`

### Step 3: Iterate on the Background
Try different scenes:
- "cozy living room setting, fireplace in background"
- "spa bathroom, white towels, zen stones"
- "outdoor garden table, golden hour lighting"

## Results

- Photography cost went from **$500/month to $30** (Midjourney subscription)
- My click-through rate on Etsy went up **40%**
- I can now create seasonal variations of the same product instantly

## Important Notes

- Always disclose if your listing photos are AI-generated (Etsy requires this)
- Use your real product photo as the reference — don't fabricate the product itself
- This works best for lifestyle/mood shots, not detailed close-ups`,
    formatType: "guide",
    difficulty: "intermediate",
    domain: "business",
    aiTools: ["midjourney"],
    tags: ["e-commerce", "photography", "etsy", "small-business"],
    author: { name: "Jess L.", avatar: "" },
    upvotes: 312,
    comments: 56,
    publishedAt: "2026-03-22",
  },
  {
    slug: "perplexity-research-assistant",
    title: "Using Perplexity as a Research Assistant for School Papers",
    summary:
      "How I use Perplexity to find sources, understand complex topics, and outline papers — without plagiarizing.",
    body: `## The Right Way to Use AI for School

Let me be clear: I'm not using AI to write my papers. I'm using it to **research better and faster**. Here's my workflow.

## Step 1: Topic Exploration

When I get an assignment, I start with a broad question in Perplexity:

\`\`\`
What are the main debates around [topic]?
Give me an overview of the key arguments on each side
with links to academic sources.
\`\`\`

Perplexity is great for this because it **cites its sources** — you can actually click through and read the original papers.

## Step 2: Source Gathering

Once I know the landscape, I ask targeted questions:

\`\`\`
Find peer-reviewed studies published after 2020 about [specific aspect].
I need sources from academic journals, not news articles.
\`\`\`

## Step 3: Understanding Dense Material

When I find a relevant paper but can't understand it, I paste the abstract and ask:

\`\`\`
Explain this abstract in simple terms.
What did they study, what did they find,
and why does it matter?
\`\`\`

## Step 4: Outlining

After my research is done, I use the AI to help structure my thoughts:

\`\`\`
I'm writing a paper arguing that [thesis].
Here are my main sources: [list].
Suggest an outline that flows logically.
\`\`\`

Then I write the actual paper myself.

## Why This Works

- Cuts research time by **60%**
- I find better, more relevant sources
- I actually **understand** my sources better
- My grades went from B+ to A/A- average this semester`,
    formatType: "guide",
    difficulty: "beginner",
    domain: "education",
    aiTools: ["perplexity"],
    tags: ["research", "school", "academic", "studying"],
    author: { name: "Alex R.", avatar: "" },
    upvotes: 178,
    comments: 29,
    publishedAt: "2026-03-20",
  },
  {
    slug: "chatgpt-excel-formulas",
    title: "Stop Googling Excel Formulas — Just Ask ChatGPT",
    summary:
      "Describe what you want in plain English and get the exact formula, plus an explanation of how it works.",
    body: `## The Old Way vs. The New Way

**Old way**: Google "excel formula to find duplicates across two columns", scroll through 5 forum posts, try 3 formulas that don't work, finally find one that does after 45 minutes.

**New way**: Tell ChatGPT what you want in plain English.

## Examples That Blew My Mind

### Finding Duplicates
**Me**: "I have names in column A and names in column B. I want to highlight any name that appears in both columns."

**ChatGPT**: Gave me the COUNTIF formula AND walked me through how to set up conditional formatting. Took 2 minutes.

### Complex Lookups
**Me**: "I have a sales table with dates, products, and amounts. I need a formula that gives me the total sales for a specific product in a specific month."

**ChatGPT**: Gave me a SUMIFS formula with the exact syntax, plus showed me how to create a dropdown for the product name.

## Pro Tips

1. **Describe your data structure** — "Column A has dates, Column B has names, Column C has amounts"
2. **Give a sample** — "For example, A1 is '2024-01-15', B1 is 'Widget', C1 is '$50'"
3. **Say what you want the result to look like** — "I want a single number that shows total revenue"
4. **Ask for explanations** — "Explain each part of the formula so I can modify it later"

## This Also Works For

- Google Sheets (just specify which one you're using)
- Basic SQL queries
- Python/pandas if you're feeling adventurous
- Pivot table setup instructions`,
    formatType: "tip",
    difficulty: "beginner",
    domain: "data",
    aiTools: ["chatgpt"],
    tags: ["excel", "formulas", "spreadsheets", "productivity"],
    author: { name: "Dana P.", avatar: "" },
    upvotes: 423,
    comments: 67,
    publishedAt: "2026-03-18",
  },
  {
    slug: "canva-ai-social-media-graphics",
    title: "Creating a Month of Social Media Graphics in 2 Hours with Canva AI",
    summary:
      "Use Canva's Magic Design and AI tools to batch-create 30 days of on-brand social posts.",
    body: `## The Challenge

As a solopreneur, I need to post on Instagram, LinkedIn, and Twitter daily. But I'm not a designer, and I don't have the budget to hire one.

## The Workflow

### Step 1: Brand Kit Setup (One-Time, 15 min)
Set up your brand colors, fonts, and logo in Canva's Brand Kit. This ensures every AI generation stays on-brand.

### Step 2: Content Calendar
Use ChatGPT to generate 30 content ideas:

\`\`\`
Generate 30 social media post ideas for a [your business type].
Mix educational, promotional, behind-the-scenes, and engagement posts.
Include a suggested visual style for each.
\`\`\`

### Step 3: Batch Create with Magic Design
For each post idea:
1. Click "Magic Design" in Canva
2. Describe what you want: "minimalist quote graphic about productivity"
3. Select your brand template
4. Customize the text
5. Resize for each platform (Canva does this automatically)

### Step 4: Schedule
Export all graphics and schedule them using Buffer or Later.

## Time Breakdown

- Content ideas: 15 minutes (ChatGPT)
- Creating 30 graphics: 90 minutes (Canva AI)
- Scheduling: 15 minutes
- **Total: ~2 hours for a full month**

## Before & After

- **Before**: 1-2 hours per day, inconsistent posting, generic templates
- **After**: 2 hours per month, daily posting, professional look`,
    formatType: "guide",
    difficulty: "beginner",
    domain: "business",
    aiTools: ["chatgpt", "canva-ai"],
    tags: ["social-media", "design", "marketing", "batch-content"],
    author: { name: "Priya M.", avatar: "" },
    upvotes: 156,
    comments: 23,
    publishedAt: "2026-03-15",
  },
  {
    slug: "claude-code-review-non-developer",
    title: "I'm Not a Developer, But Claude Helps Me Understand My Contractor's Code",
    summary:
      "How a non-technical founder uses Claude to review pull requests and ask smart questions.",
    body: `## My Situation

I'm a non-technical founder who hired a freelance developer to build my app. I had no way to evaluate if the code was good, if they were overcharging for simple tasks, or if they were cutting corners.

## What I Do Now

Whenever my developer submits code, I paste it into Claude with this prompt:

\`\`\`
I'm a non-technical founder reviewing my developer's code.
Please help me understand:

1. What does this code do, in plain English?
2. Is this a reasonable amount of code for the task?
3. Are there any obvious issues or red flags?
4. What questions should I ask my developer about this?

Here's the code:
[paste code here]
\`\`\`

## What I've Learned

- Claude caught a **security vulnerability** in my login flow that could have exposed user passwords
- I discovered my developer was spending 3 hours on things that should take 30 minutes
- I can now have **informed conversations** about technical decisions
- My developer actually respects me more because I ask good questions

## Important Caveats

- AI code review isn't a replacement for a real code review by another developer
- Use it to **learn and ask better questions**, not to micromanage
- If Claude flags something serious, hire a second developer for a proper audit`,
    formatType: "guide",
    difficulty: "intermediate",
    domain: "business",
    aiTools: ["claude"],
    tags: ["code-review", "founder", "non-technical", "hiring"],
    author: { name: "Tom H.", avatar: "" },
    upvotes: 298,
    comments: 45,
    publishedAt: "2026-03-12",
  },
  {
    slug: "voice-notes-to-blog-posts",
    title: "Turn Voice Notes into Polished Blog Posts in 10 Minutes",
    summary:
      "Record your thoughts on a walk, then use AI to transform rambling voice notes into structured articles.",
    body: `## The Idea

I have great ideas when I'm walking, driving, or showering — but I never sit down to write them out. So I started recording voice notes and letting AI do the heavy lifting.

## The Workflow

### Step 1: Record
Use your phone's voice memo app. Just talk naturally — don't worry about structure. I usually record for 5-10 minutes.

### Step 2: Transcribe
Upload to a free transcription tool (I use Whisper via the OpenAI app, but even the built-in iPhone transcription works).

### Step 3: Transform
Paste the transcript into Claude with this prompt:

\`\`\`
Here's a transcript of my voice notes about [topic].
Please turn this into a well-structured blog post:

- Keep my voice and personality
- Add clear headings and subheadings
- Remove filler words and repetition
- Keep it under 800 words
- Add a compelling intro and conclusion
- Suggest a title and meta description

Transcript:
[paste here]
\`\`\`

### Step 4: Edit
Review Claude's output and make it yours. I usually spend 5-10 minutes adding personal touches and fixing anything that doesn't sound like me.

## Why This Works

- **Captures ideas when they're fresh** — not when you're staring at a blank screen
- **Removes the blank page problem** — you're editing, not creating from scratch
- **Maintains your voice** — because the raw material IS your voice
- Output: **2-3 blog posts per week** (up from 1 per month)`,
    formatType: "guide",
    difficulty: "beginner",
    domain: "writing",
    aiTools: ["claude"],
    tags: ["blogging", "voice-notes", "content-creation", "writing"],
    author: { name: "Nina S.", avatar: "" },
    upvotes: 201,
    comments: 38,
    publishedAt: "2026-03-10",
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostsByCategory(categorySlug: string): Post[] {
  return posts.filter((p) => p.domain === categorySlug);
}

export function searchPosts(query: string): Post[] {
  const q = query.toLowerCase();
  return posts.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      p.aiTools.some((t) => t.toLowerCase().includes(q))
  );
}
