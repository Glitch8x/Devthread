import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3005;

// Initialize OpenAI conditionally
const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

app.post('/api/generate-playbook', async (req, res) => {
  const { projectData } = req.body;

  if (!projectData.name) {
    return res.status(400).json({ error: 'Project name is required' });
  }

  // If no API key is found, use high-quality fallback
  if (!process.env.OPENAI_API_KEY) {
    return res.json({
      playbook: {
        storyAngle: {
          title: `The ${projectData.name} Revolution`,
          description: `Transforming ${projectData.description.slice(0, 50)} into a Solana-native powerhouse.`
        },
        engagement: [
          { action: "Ecosystem Alignment", strategy: "Identify 5 major Solana influencers and engage with their 'Build-in-Public' threads." },
          { action: "Value Injection", strategy: "Reply to tech hurdles on X with how your project solves specific pain points." }
        ],
        events: ["SagaPad Demo Day", "Solana Breakpoint", "Colosseum Sprints"],
        plan: [
          { focus: "Foundations", posts: [`Introducing ${projectData.name}`, "Why we chose Solana", "The problem we're solving"] },
          { focus: "Technical Deep Dive", posts: ["Our Rust implementation", "Handling high throughput", "Security audits"] }
        ],
        thread: [
          { tag: "HOOK", content: `We're building ${projectData.name} on Solana because the status quo is broken. 🚀`, isCode: false },
          { tag: "THE WHY", content: `Most projects fail because they lack the throughput of Solana. We're changing that.`, isCode: false },
          { tag: "TECH", content: `// Core logic\npub fn initialize(ctx: Context<Initialize>) -> Result<()> { ... }`, isCode: true }
        ]
      }
    });
  }

  try {
    if (!openai) throw new Error('OpenAI client not initialized');
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are a Solana Ecosystem Growth Specialist. You help Hackathon projects win by crafting elite social strategies.
          
          TASK: Create a Social Playbook for a project.
          
          REQUIREMENTS:
          1. storyAngle: A punchy title and 1-sentence description.
          2. engagement: 2 specific strategies for X.
          3. events: 3 relevant Solana events or communities.
          4. plan: A 2-week content plan (2 weeks for MVP) with specific post ideas.
          5. thread: A high-converting 5-part thread.
          
          Return as a JSON object with 'playbook' key containing these fields.`
        },
        {
          role: "user",
          content: `Project Profile:
          Name: ${projectData.name}
          Description: ${projectData.description}
          Audience: ${projectData.audience}
          Stack: ${projectData.stack}
          Background: ${projectData.background}`
        }
      ],
      response_format: { type: "json_object" }
    });

    const data = JSON.parse(completion.choices[0].message.content);
    res.json(data);

  } catch (error) {
    console.error('Generation error:', error);
    res.status(500).json({ error: 'Failed to generate playbook' });
  }
});

app.listen(PORT, () => {
  console.log(`DevThread Backend running on http://localhost:${PORT}`);
});
