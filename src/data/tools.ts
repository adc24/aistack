export interface AITool {
  id: string;
  name: string;
  url: string;
  domain: string;
  categories: string[];
  description: string;
  tags: string[];
  logo: string;
  rating: number;
  votes: number;
  visits: number;
  dateAdded: string;
}

export const CATEGORIES = [
  "AI Chatbots",
  "AI Image Generation",
  "AI Video Tools",
  "AI Coding Tools",
  "AI Writing Tools",
  "AI Voice Tools",
  "AI Productivity Tools",
  "AI Marketing Tools",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_ICONS: Record<string, string> = {
  "AI Chatbots": "💬",
  "AI Image Generation": "🎨",
  "AI Video Tools": "🎬",
  "AI Coding Tools": "💻",
  "AI Writing Tools": "✍️",
  "AI Voice Tools": "🎙️",
  "AI Productivity Tools": "⚡",
  "AI Marketing Tools": "📈",
};

// Domain-to-category mapping for auto-categorization
export const DOMAIN_CATEGORY_MAP: Record<string, string[]> = {
  "chat.openai.com": ["AI Chatbots", "AI Writing Tools", "AI Coding Tools"],
  "openai.com": ["AI Chatbots", "AI Coding Tools"],
  "midjourney.com": ["AI Image Generation"],
  "runwayml.com": ["AI Video Tools", "AI Image Generation"],
  "claude.ai": ["AI Chatbots", "AI Writing Tools", "AI Coding Tools"],
  "anthropic.com": ["AI Chatbots"],
  "perplexity.ai": ["AI Chatbots", "AI Productivity Tools"],
  "elevenlabs.io": ["AI Voice Tools"],
  "leonardo.ai": ["AI Image Generation"],
  "stability.ai": ["AI Image Generation"],
  "github.com": ["AI Coding Tools"],
  "copilot.github.com": ["AI Coding Tools"],
  "jasper.ai": ["AI Writing Tools", "AI Marketing Tools"],
  "copy.ai": ["AI Writing Tools", "AI Marketing Tools"],
  "synthesia.io": ["AI Video Tools"],
  "descript.com": ["AI Video Tools", "AI Voice Tools"],
  "notion.so": ["AI Productivity Tools", "AI Writing Tools"],
  "grammarly.com": ["AI Writing Tools"],
  "canva.com": ["AI Image Generation", "AI Marketing Tools"],
};

export const SAMPLE_TOOLS: AITool[] = [
  {
    id: "1",
    name: "ChatGPT",
    url: "https://chat.openai.com",
    domain: "chat.openai.com",
    categories: ["AI Chatbots", "AI Writing Tools", "AI Coding Tools"],
    description: "Advanced AI chatbot by OpenAI that can help with writing, coding, analysis, and creative tasks using GPT-4.",
    tags: ["chatbot", "gpt", "openai", "conversation", "writing"],
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    rating: 4.7,
    votes: 12540,
    visits: 98500,
    dateAdded: "2024-01-15",
  },
  {
    id: "2",
    name: "Midjourney",
    url: "https://www.midjourney.com",
    domain: "midjourney.com",
    categories: ["AI Image Generation"],
    description: "Create stunning AI-generated art and images from text prompts with incredible detail and artistic quality.",
    tags: ["image", "art", "generation", "creative", "design"],
    logo: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Midjourney_Emblem.png",
    rating: 4.6,
    votes: 8920,
    visits: 67300,
    dateAdded: "2024-02-10",
  },
  {
    id: "3",
    name: "Runway",
    url: "https://runwayml.com",
    domain: "runwayml.com",
    categories: ["AI Video Tools", "AI Image Generation"],
    description: "Next-generation AI video editing and generation tool. Create and edit videos with powerful AI features.",
    tags: ["video", "editing", "generation", "creative", "film"],
    logo: "https://images.seeklogo.com/logo-png/52/1/runway-logo-png_seeklogo-527tried.png",
    rating: 4.4,
    votes: 5640,
    visits: 45200,
    dateAdded: "2024-03-05",
  },
  {
    id: "4",
    name: "Claude",
    url: "https://claude.ai",
    domain: "claude.ai",
    categories: ["AI Chatbots", "AI Writing Tools", "AI Coding Tools"],
    description: "Anthropic's AI assistant known for thoughtful, nuanced conversations and strong reasoning capabilities.",
    tags: ["chatbot", "anthropic", "reasoning", "analysis", "writing"],
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/78/Anthropic_logo.svg",
    rating: 4.8,
    votes: 9870,
    visits: 82100,
    dateAdded: "2024-01-20",
  },
  {
    id: "5",
    name: "Perplexity",
    url: "https://www.perplexity.ai",
    domain: "perplexity.ai",
    categories: ["AI Chatbots", "AI Productivity Tools"],
    description: "AI-powered search engine that provides accurate answers with cited sources and real-time information.",
    tags: ["search", "research", "answers", "citations", "knowledge"],
    logo: "https://images.seeklogo.com/logo-png/55/1/perplexity-ai-logo-png_seeklogo-559116.png",
    rating: 4.5,
    votes: 7230,
    visits: 56800,
    dateAdded: "2024-02-28",
  },
  {
    id: "6",
    name: "ElevenLabs",
    url: "https://elevenlabs.io",
    domain: "elevenlabs.io",
    categories: ["AI Voice Tools"],
    description: "Generate realistic AI voices and clone voices for content creation, dubbing, and accessibility.",
    tags: ["voice", "speech", "tts", "cloning", "audio"],
    logo: "https://images.seeklogo.com/logo-png/52/1/elevenlabs-logo-png_seeklogo-524529.png",
    rating: 4.5,
    votes: 6120,
    visits: 41500,
    dateAdded: "2024-03-12",
  },
  {
    id: "7",
    name: "Leonardo AI",
    url: "https://leonardo.ai",
    domain: "leonardo.ai",
    categories: ["AI Image Generation"],
    description: "Create production-quality visual assets with unprecedented control, speed, and style consistency.",
    tags: ["image", "art", "design", "game-assets", "generation"],
    logo: "https://images.seeklogo.com/logo-png/52/2/leonardo-ai-logo-png_seeklogo-524980.png",
    rating: 4.3,
    votes: 4890,
    visits: 38900,
    dateAdded: "2024-04-01",
  },
  {
    id: "8",
    name: "Stable Diffusion",
    url: "https://stability.ai",
    domain: "stability.ai",
    categories: ["AI Image Generation"],
    description: "Open-source AI image generation model. Create detailed images from text descriptions locally or in the cloud.",
    tags: ["image", "open-source", "generation", "stable", "diffusion"],
    logo: "https://images.seeklogo.com/logo-png/50/1/stability-ai-logo-png_seeklogo-509374.png",
    rating: 4.4,
    votes: 7650,
    visits: 52400,
    dateAdded: "2024-01-08",
  },
];
