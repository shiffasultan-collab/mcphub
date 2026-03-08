export default function SubmitPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <a href="/" className="text-gray-400 hover:text-purple-600 text-sm">← MCPHub</a>
          <span className="text-gray-200">|</span>
          <span className="font-semibold text-gray-800 text-sm">Submit a Server</span>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Submit an MCP Server</h1>
          <p className="text-gray-600">
            Know an MCP server that should be listed here? Submit a PR to our GitHub repository.
            Free listings are community-reviewed; featured listings get priority placement.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 mb-12">
          {/* Free listing */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <div className="text-2xl mb-3">🔌</div>
            <h2 className="font-bold text-gray-900 text-lg mb-1">Free Listing</h2>
            <p className="text-gray-500 text-sm mb-4">Community-reviewed. Appears in directory after approval.</p>
            <ul className="text-sm text-gray-600 space-y-2 mb-6">
              <li>✓ Listed in directory</li>
              <li>✓ Search & filter visibility</li>
              <li>✓ Category + tags</li>
              <li>✗ Featured badge</li>
              <li>✗ Priority placement</li>
            </ul>
            <a
              href="https://github.com/shiffasultan-collab/mcphub/issues/new?template=submit-server.md"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-gray-900 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-gray-700 transition-colors"
            >
              Submit via GitHub →
            </a>
          </div>

          {/* Featured listing */}
          <div className="bg-white border-2 border-purple-400 rounded-2xl p-6 relative">
            <div className="absolute -top-3 right-4 bg-purple-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
              POPULAR
            </div>
            <div className="text-2xl mb-3">⭐</div>
            <h2 className="font-bold text-gray-900 text-lg mb-1">Featured Listing</h2>
            <div className="text-purple-600 font-bold text-xl mb-1">$49<span className="text-sm font-normal text-gray-500">/month</span></div>
            <p className="text-gray-500 text-sm mb-4">Top placement, verified review, analytics dashboard.</p>
            <ul className="text-sm text-gray-600 space-y-2 mb-6">
              <li>✓ Everything in Free</li>
              <li>✓ ⭐ Featured badge</li>
              <li>✓ Top of category + homepage</li>
              <li>✓ Manual verification testing</li>
              <li>✓ Monthly analytics report</li>
            </ul>
            <a
              href="mailto:hello@mcphub.dev?subject=Featured Listing Enquiry"
              className="block text-center bg-purple-600 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-purple-700 transition-colors"
            >
              Get Featured — $49/mo →
            </a>
          </div>
        </div>

        {/* Verified badge */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
          <div className="text-3xl mb-3">✓</div>
          <h2 className="font-bold text-gray-900 mb-1">Verified Badge — $99 one-time</h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto mb-4">
            We test your MCP server end-to-end, confirm it works with Claude/GPT/Gemini, and award
            a permanent ✓ Verified badge. Builds trust with developers evaluating your server.
          </p>
          <a
            href="mailto:hello@mcphub.dev?subject=Verified Badge"
            className="inline-block bg-gray-900 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-700 transition-colors"
          >
            Request Verification — $99 →
          </a>
        </div>
      </div>
    </main>
  );
}
