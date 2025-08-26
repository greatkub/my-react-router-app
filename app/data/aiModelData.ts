export interface AIModelData {
  model: string;
  input: number;
  output: number;
  logo: string;
}

export const AI_MODEL_DATA: AIModelData[] = [
  {
    model: "ChatGPT",
    input: 4.7,
    output: 3.7,
    logo: "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/openai.svg",
  },
  {
    model: "Gemini",
    input: 7.3,
    output: 5.3,
    logo: "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/gemini-color.svg",
  },
  {
    model: "Anthropic",
    input: 8.0,
    output: 4.7,
    logo: "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/anthropic.svg",
  },
  {
    model: "Deepseek",
    input: 4.0,
    output: 4.0,
    logo: "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/deepseek-color.svg",
  },
  {
    model: "Llama",
    input: 4.0,
    output: 2.0,
    logo: "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/meta-color.svg",
  },
  {
    model: "Perplexity",
    input: 6.0,
    output: 2.0,
    logo: "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/perplexity-color.svg",
  },
];
