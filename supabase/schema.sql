-- AIShare MVP Schema
-- Run this in Supabase SQL Editor (Dashboard → SQL Editor → New query)

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  icon TEXT NOT NULL DEFAULT '📁',
  description TEXT NOT NULL DEFAULT '',
  color TEXT NOT NULL DEFAULT 'bg-slate-500 text-white border-slate-500',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Anyone can create categories" ON categories FOR INSERT WITH CHECK (true);

-- Seed default categories
INSERT INTO categories (name, slug, icon, description, color, sort_order) VALUES
  ('Writing & Content', 'writing', '✍️', 'Create better emails, articles, social posts, and more', 'bg-blue-500 text-white border-blue-500', 1),
  ('Business & Marketing', 'business', '📈', 'Grow your business with AI-powered strategies', 'bg-emerald-500 text-white border-emerald-500', 2),
  ('Education & Learning', 'education', '🎓', 'Learn faster and teach more effectively', 'bg-violet-500 text-white border-violet-500', 3),
  ('Design & Visual', 'design', '🎨', 'Create stunning visuals and design assets', 'bg-pink-500 text-white border-pink-500', 4),
  ('Productivity & Automation', 'productivity', '⚡', 'Save time and automate repetitive tasks', 'bg-amber-500 text-white border-amber-500', 5),
  ('Data & Analysis', 'data', '📊', 'Make sense of numbers and extract insights', 'bg-cyan-500 text-white border-cyan-500', 6),
  ('Personal & Lifestyle', 'personal', '🏠', 'AI for cooking, fitness, travel, and everyday life', 'bg-orange-500 text-white border-orange-500', 7),
  ('Research & Knowledge', 'research', '🔍', 'Dig deeper and find answers faster', 'bg-indigo-500 text-white border-indigo-500', 8)
ON CONFLICT (slug) DO NOTHING;

-- Posts table
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  body JSONB NOT NULL DEFAULT '{}',
  format_type TEXT NOT NULL DEFAULT 'guide',
  difficulty TEXT NOT NULL DEFAULT 'beginner',
  domain TEXT NOT NULL,
  ai_tools TEXT[] DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  author_name TEXT NOT NULL DEFAULT 'Anonymous',
  upvote_count INTEGER DEFAULT 0,
  comment_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Votes table
CREATE TABLE votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  voter_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (post_id, voter_id)
);

-- Indexes
CREATE INDEX idx_posts_created ON posts(created_at DESC);
CREATE INDEX idx_posts_upvotes ON posts(upvote_count DESC);
CREATE INDEX idx_posts_domain ON posts(domain);
CREATE INDEX idx_votes_post ON votes(post_id);

-- Enable RLS (but allow all operations for now — no auth MVP)
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;

-- Open policies (anyone can read/write — will restrict with auth later)
CREATE POLICY "Anyone can read posts" ON posts FOR SELECT USING (true);
CREATE POLICY "Anyone can create posts" ON posts FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update posts" ON posts FOR UPDATE USING (true);

CREATE POLICY "Anyone can read votes" ON votes FOR SELECT USING (true);
CREATE POLICY "Anyone can create votes" ON votes FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can delete votes" ON votes FOR DELETE USING (true);

-- Seed data (the 8 example posts)
INSERT INTO posts (title, summary, body, format_type, difficulty, domain, ai_tools, tags, author_name, upvote_count, created_at) VALUES
(
  'How I Use ChatGPT to Summarize 50+ Emails Every Morning',
  'A simple prompt that saves me 30 minutes each day by turning a flooded inbox into a clear action list.',
  '{"steps": [{"title": "The Problem", "content": "I get 50-80 emails overnight. Reading each one takes forever, and I kept missing important ones buried between newsletters and notifications."}, {"title": "The Prompt", "content": "Every morning, I forward my unread emails to ChatGPT and use this prompt:\n\nReview these emails and create:\n1. A priority list of emails that need a response today\n2. A one-line summary of each email\n3. Any deadlines or action items mentioned\n4. Emails I can safely archive"}, {"title": "How It Works", "content": "1. Open ChatGPT and start a new chat\n2. Copy-paste the email contents (or use the Gmail plugin)\n3. Paste the prompt above\n4. Review the summary — takes about 2 minutes vs. 30+ minutes"}, {"title": "Results", "content": "Went from 30+ minutes of email triage to 5 minutes. Haven''t missed an important email in 3 months."}, {"title": "Pro Tips", "content": "Add \"Flag anything that seems urgent\" to catch time-sensitive items. Customize the prompt for your industry. Works great with Claude too for longer email threads."}]}',
  'guide', 'beginner', 'productivity', ARRAY['chatgpt'], ARRAY['email', 'morning-routine', 'time-saving'], 'Sarah K.', 247, now() - interval '5 days'
),
(
  'I Let Claude Plan All My Meals for the Week (and It Actually Works)',
  'Give Claude your dietary preferences, budget, and schedule — get a full week of meals with a grocery list.',
  '{"steps": [{"title": "Why I Tried This", "content": "Meal planning was the bane of my existence. Every Sunday I''d stare at the fridge for 20 minutes, give up, and order DoorDash."}, {"title": "My Prompt", "content": "I need a meal plan for the week. Here''s what I need:\n- 2 adults, budget around $120/week\n- I''m dairy-free, my partner eats everything\n- We have about 30 minutes for dinner on weekdays\n- We like Asian and Mexican food\n- We already have rice, pasta, basic spices, and olive oil\n\nPlease create:\n1. A Monday-Sunday dinner plan\n2. 3 easy lunch ideas I can meal prep on Sunday\n3. A consolidated grocery list organized by store section\n4. Any prep I can do on Sunday to save time during the week"}, {"title": "What I Got Back", "content": "Claude gave me a detailed plan with recipes that actually made sense together — using leftover chicken from Monday in Wednesday''s stir fry. The grocery list was organized by produce, protein, pantry, and frozen sections."}, {"title": "The Impact", "content": "Grocery bill dropped from ~$180 to ~$110/week. We eat out 70% less. Sunday meal prep takes about 1 hour with Claude''s instructions."}]}',
  'guide', 'beginner', 'personal', ARRAY['claude'], ARRAY['meal-planning', 'cooking', 'budget'], 'Mike T.', 189, now() - interval '8 days'
),
(
  'Creating Product Photos with Midjourney That Look Like Studio Shots',
  'How a small Etsy seller replaced $500 product photography with AI-generated images that increased sales by 40%.',
  '{"steps": [{"title": "Background", "content": "I sell handmade candles on Etsy. Professional product photography was costing me $500 per collection, and I launch new scents every month."}, {"title": "Take a Basic Photo", "content": "Take a simple, well-lit photo of your product on a white background. Phone camera is totally fine."}, {"title": "Use Midjourney''s Image Reference", "content": "Upload your photo and use this prompt structure:\n\n[your product image] elegant product photography of a handmade candle, warm ambient lighting, marble surface, eucalyptus leaves scattered around, soft bokeh background, editorial style, 4k --ar 4:5 --stylize 200"}, {"title": "Iterate on the Background", "content": "Try different scenes:\n- cozy living room setting, fireplace in background\n- spa bathroom, white towels, zen stones\n- outdoor garden table, golden hour lighting"}, {"title": "Results", "content": "Photography cost went from $500/month to $30 (Midjourney subscription). Click-through rate on Etsy went up 40%."}, {"title": "Important Notes", "content": "Always disclose if your listing photos are AI-generated. Use your real product photo as the reference. This works best for lifestyle/mood shots, not detailed close-ups."}]}',
  'guide', 'intermediate', 'business', ARRAY['midjourney'], ARRAY['e-commerce', 'photography', 'etsy', 'small-business'], 'Jess L.', 312, now() - interval '11 days'
),
(
  'Using Perplexity as a Research Assistant for School Papers',
  'How I use Perplexity to find sources, understand complex topics, and outline papers — without plagiarizing.',
  '{"steps": [{"title": "The Right Way to Use AI for School", "content": "I''m not using AI to write my papers. I''m using it to research better and faster."}, {"title": "Topic Exploration", "content": "Start with a broad question in Perplexity:\n\nWhat are the main debates around [topic]? Give me an overview of the key arguments on each side with links to academic sources.\n\nPerplexity is great because it cites its sources — you can click through and read the original papers."}, {"title": "Source Gathering", "content": "Ask targeted questions:\n\nFind peer-reviewed studies published after 2020 about [specific aspect]. I need sources from academic journals, not news articles."}, {"title": "Understanding Dense Material", "content": "When you find a relevant paper but can''t understand it, paste the abstract and ask:\n\nExplain this abstract in simple terms. What did they study, what did they find, and why does it matter?"}, {"title": "Results", "content": "Cuts research time by 60%. Better, more relevant sources. My grades went from B+ to A/A- average this semester."}]}',
  'guide', 'beginner', 'education', ARRAY['perplexity'], ARRAY['research', 'school', 'academic', 'studying'], 'Alex R.', 178, now() - interval '13 days'
),
(
  'Stop Googling Excel Formulas — Just Ask ChatGPT',
  'Describe what you want in plain English and get the exact formula, plus an explanation of how it works.',
  '{"steps": [{"title": "The Old Way vs. The New Way", "content": "Old way: Google it, scroll through 5 forum posts, try 3 formulas that don''t work. New way: Tell ChatGPT what you want in plain English."}, {"title": "Finding Duplicates", "content": "Me: I have names in column A and names in column B. I want to highlight any name that appears in both columns.\n\nChatGPT: Gave me the COUNTIF formula AND walked me through conditional formatting. Took 2 minutes."}, {"title": "Complex Lookups", "content": "Me: I have a sales table with dates, products, and amounts. I need a formula for total sales of a specific product in a specific month.\n\nChatGPT: Gave me a SUMIFS formula with exact syntax, plus showed me how to create a dropdown."}, {"title": "Pro Tips", "content": "1. Describe your data structure\n2. Give a sample row\n3. Say what you want the result to look like\n4. Ask for explanations so you can modify it later\n\nAlso works for Google Sheets, SQL queries, and Python/pandas."}]}',
  'tip', 'beginner', 'data', ARRAY['chatgpt'], ARRAY['excel', 'formulas', 'spreadsheets', 'productivity'], 'Dana P.', 423, now() - interval '15 days'
),
(
  'Creating a Month of Social Media Graphics in 2 Hours with Canva AI',
  'Use Canva''s Magic Design and AI tools to batch-create 30 days of on-brand social posts.',
  '{"steps": [{"title": "The Challenge", "content": "As a solopreneur, I need to post on Instagram, LinkedIn, and Twitter daily. But I''m not a designer."}, {"title": "Brand Kit Setup (One-Time)", "content": "Set up your brand colors, fonts, and logo in Canva''s Brand Kit. This ensures every AI generation stays on-brand."}, {"title": "Content Calendar", "content": "Use ChatGPT to generate 30 content ideas:\n\nGenerate 30 social media post ideas for a [your business type]. Mix educational, promotional, behind-the-scenes, and engagement posts. Include a suggested visual style for each."}, {"title": "Batch Create with Magic Design", "content": "For each post idea:\n1. Click Magic Design in Canva\n2. Describe what you want\n3. Select your brand template\n4. Customize the text\n5. Resize for each platform (automatic)"}, {"title": "Time Breakdown", "content": "Content ideas: 15 minutes (ChatGPT)\nCreating 30 graphics: 90 minutes (Canva AI)\nScheduling: 15 minutes\nTotal: ~2 hours for a full month"}]}',
  'guide', 'beginner', 'business', ARRAY['chatgpt', 'canva-ai'], ARRAY['social-media', 'design', 'marketing', 'batch-content'], 'Priya M.', 156, now() - interval '18 days'
),
(
  'I''m Not a Developer, But Claude Helps Me Understand My Contractor''s Code',
  'How a non-technical founder uses Claude to review pull requests and ask smart questions.',
  '{"steps": [{"title": "My Situation", "content": "I''m a non-technical founder who hired a freelance developer. I had no way to evaluate if the code was good or if they were cutting corners."}, {"title": "What I Do Now", "content": "Whenever my developer submits code, I paste it into Claude with this prompt:\n\nI''m a non-technical founder reviewing my developer''s code. Please help me understand:\n1. What does this code do, in plain English?\n2. Is this a reasonable amount of code for the task?\n3. Are there any obvious issues or red flags?\n4. What questions should I ask my developer about this?"}, {"title": "What I''ve Learned", "content": "Claude caught a security vulnerability in my login flow. I discovered my developer was spending 3 hours on 30-minute tasks. I can now have informed conversations about technical decisions."}, {"title": "Important Caveats", "content": "AI code review isn''t a replacement for a real code review by another developer. Use it to learn and ask better questions, not to micromanage."}]}',
  'guide', 'intermediate', 'business', ARRAY['claude'], ARRAY['code-review', 'founder', 'non-technical', 'hiring'], 'Tom H.', 298, now() - interval '21 days'
),
(
  'Turn Voice Notes into Polished Blog Posts in 10 Minutes',
  'Record your thoughts on a walk, then use AI to transform rambling voice notes into structured articles.',
  '{"steps": [{"title": "The Idea", "content": "I have great ideas when I''m walking or driving — but I never sit down to write them out. So I started recording voice notes and letting AI do the heavy lifting."}, {"title": "Record", "content": "Use your phone''s voice memo app. Just talk naturally — don''t worry about structure. I usually record for 5-10 minutes."}, {"title": "Transcribe", "content": "Upload to a free transcription tool (I use Whisper via the OpenAI app, but even built-in iPhone transcription works)."}, {"title": "Transform", "content": "Paste the transcript into Claude:\n\nHere''s a transcript of my voice notes about [topic]. Please turn this into a well-structured blog post:\n- Keep my voice and personality\n- Add clear headings and subheadings\n- Remove filler words and repetition\n- Keep it under 800 words\n- Add a compelling intro and conclusion"}, {"title": "Why This Works", "content": "Captures ideas when they''re fresh. Removes the blank page problem. Maintains your voice because the raw material IS your voice. Output: 2-3 blog posts per week (up from 1 per month)."}]}',
  'guide', 'beginner', 'writing', ARRAY['claude'], ARRAY['blogging', 'voice-notes', 'content-creation', 'writing'], 'Nina S.', 201, now() - interval '23 days'
);
