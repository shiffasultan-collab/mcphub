export type Category =
  | "devops"
  | "crypto"
  | "data"
  | "security"
  | "productivity"
  | "ai"
  | "communication"
  | "storage"
  | "search"
  | "developer-tools";

export type Compatibility = "claude" | "gpt" | "gemini" | "local" | "all";

export interface MCPServer {
  id: string;
  name: string;
  description: string;
  category: Category;
  tags: string[];
  author: string;
  githubUrl: string;
  installCommand: string;
  compatibility: Compatibility[];
  stars?: number;
  verified: boolean;
  featured: boolean;
  addedAt: string; // ISO date
}
