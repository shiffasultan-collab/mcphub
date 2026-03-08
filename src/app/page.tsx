import { servers } from "@/data/servers";
import { DirectoryClient } from "@/components/DirectoryClient";

export default function HomePage() {
  const featured = servers.filter((s) => s.featured);
  const total = servers.length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🔌</span>
            <span className="font-bold text-gray-900 text-lg">MCPHub</span>
            <span className="hidden sm:inline text-gray-400 text-sm ml-1">— MCP Server Directory</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/modelcontextprotocol/servers"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-gray-900"
            >
              Submit Server →
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-14 pb-10 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 leading-tight">
          The MCP Server Directory
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-6">
          Discover, compare, and install{" "}
          <span className="text-purple-600 font-medium">Model Context Protocol</span> servers.
          Compatible with Claude, GPT, Gemini, and local models.
        </p>
        <div className="flex justify-center gap-6 text-sm text-gray-500">
          <span>🔌 {total} servers</span>
          <span>✓ {servers.filter((s) => s.verified).length} verified</span>
          <span>⭐ {featured.length} featured</span>
        </div>
      </section>

      {/* Featured Strip */}
      {featured.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 pb-8">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            ⭐ Featured
          </h2>
          <div className="flex gap-2 flex-wrap">
            {featured.map((s) => (
              <span
                key={s.id}
                className="bg-white border border-purple-200 text-purple-700 text-sm px-3 py-1.5 rounded-full hover:bg-purple-50 cursor-default"
              >
                {s.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Directory */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <DirectoryClient servers={servers} />
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8 text-center text-sm text-gray-400">
        <p>
          MCPHub — Community-curated MCP server directory. Built with ❤️ &nbsp;|&nbsp;
          <a href="https://modelcontextprotocol.io" className="hover:text-purple-600" target="_blank" rel="noopener noreferrer">
            What is MCP?
          </a>
        </p>
      </footer>
    </main>
  );
}
