import { useMemo, useState } from 'react';
import { ArrowRight, Clock, Search, Sparkles } from 'lucide-react';

export interface BlogSummary {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  category: 'Engineering' | 'Math & Strategy' | 'Open Source';
  readTime: string;
  badge: string;
  interactiveWidget: string;
}

const CATEGORIES = ['All', 'Math & Strategy', 'Engineering'] as const;

export default function BlogFilterGrid({ posts }: { posts: BlogSummary[] }) {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.interactiveWidget.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [posts, category, query]);

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`neo-btn px-3.5 py-1.5 font-mono text-xs font-extrabold uppercase ${
                category === cat ? 'bg-[#CCFF00] text-black' : 'bg-[var(--bg-surface)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blogs or labs..."
            aria-label="Search blog articles"
            className="w-full border-[2.5px] border-[var(--border-color)] bg-[var(--bg-surface)] py-2 pl-9 pr-3 font-mono text-xs font-bold focus:outline-none shadow-[3px_3px_0px_0px_var(--shadow-color)]"
          />
        </div>
      </div>

      {/* Article Cards */}
      {filtered.length === 0 ? (
        <div className="neo-card p-8 text-center">
          <p className="font-mono text-sm font-bold">No matching articles found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((post) => (
            <a
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="neo-card group flex flex-col justify-between p-6 transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="neo-badge bg-[#FACC15] text-black">{post.category}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[var(--ink-muted)]">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="font-display text-xl font-extrabold uppercase leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                  {post.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[var(--border-color)] pt-4">
                <span className="inline-flex items-center gap-1.5 border border-[var(--border-color)] bg-[#CCFF00]/40 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase">
                  <Sparkles className="h-3 w-3" />
                  Lab: {post.interactiveWidget}
                </span>

                <span className="inline-flex items-center gap-1 font-mono text-xs font-extrabold uppercase">
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
