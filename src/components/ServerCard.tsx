"use client";
import type { MCPServer } from "@/types/server";

const compatIcons: Record<string, string> = {
  all: "🌐",
  claude: "🤖",
  gpt: "💬",
  gemini: "✨",
  local: "🖥️",
};

export function ServerCard({ server }: { server: MCPServer }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-3 hover:shadow-md hover:border-purple-300 transition-all">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-900 text-sm">{server.name}</h3>
            {server.verified && (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                ✓ Verified
              </span>
            )}
            {server.featured && (
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
                ⭐ Featured
              </span>
            )}
          </div>
          <p className="text-gray-500 text-xs mt-1">{server.author}</p>
        </div>
        {server.stars && (
          <span className="text-xs text-gray-400 whitespace-nowrap">⭐ {server.stars.toLocaleString()}</span>
        )}
      </div>

      <p className="text-gray-700 text-sm leading-relaxed">{server.description}</p>

      <div className="flex flex-wrap gap-1.5">
        {server.tags.map((tag) => (
          <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
        <div className="flex gap-1">
          {server.compatibility.map((c) => (
            <span key={c} title={c} className="text-base">
              {compatIcons[c]}
            </span>
          ))}
        </div>
        <a
          href={server.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-purple-600 hover:text-purple-800 font-medium"
        >
          GitHub →
        </a>
      </div>

      <div className="bg-gray-900 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
        <code className="text-xs text-green-400 font-mono truncate flex-1">
          {server.installCommand}
        </code>
        <button
          onClick={() => navigator.clipboard.writeText(server.installCommand)}
          className="text-gray-400 hover:text-white text-xs shrink-0"
          title="Copy install command"
        >
          📋
        </button>
      </div>
    </div>
  );
}
