import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Clock, AlertCircle } from 'lucide-react';
import { episodes } from '../data/episodes';

function Episodes() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const catParam = searchParams.get('category');
    setSelectedCategory(catParam || 'All');
  }, [searchParams]);

  const categories = ['All', ...new Set(episodes.map((ep) => ep.category))];

  const filteredEpisodes = episodes.filter((ep) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      ep.title.toLowerCase().includes(q) ||
      ep.description.toLowerCase().includes(q) ||
      ep.category.toLowerCase().includes(q) ||
      ep.slug.toLowerCase().includes(q);
    const matchesCategory = selectedCategory === 'All' || ep.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCategoryChange = (category) => {
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
    setSelectedCategory(category);
  };

  const difficultyStyle = (diff) => {
    switch (diff) {
      case 'Easy':   return 'text-emerald-400 bg-emerald-900/20 border-emerald-800/30';
      case 'Medium': return 'text-amber-400 bg-amber-900/20 border-amber-800/30';
      case 'Hard':   return 'text-red-400 bg-red-900/20 border-red-800/30';
      default:       return 'text-[#666] bg-[#1a1a1a] border-[#2a2a2a]';
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 w-full">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-main">All Episodes</h1>
        <p className="text-sm text-text-muted mt-1">
          {episodes.length} stories available · Search or filter by topic
        </p>
      </div>

      {/* Search + Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        {/* Search */}
        <div className="relative flex-grow max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stories..."
            className="w-full pl-9 pr-4 py-2 bg-card border border-border text-sm text-text-main rounded-md outline-none focus:border-primary/50 transition-colors placeholder:text-text-faint"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 items-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all cursor-pointer ${
                selectedCategory === category
                  ? 'bg-primary border-primary text-white shadow-sm'
                  : 'bg-card text-text-muted border-border hover:border-slate-300 hover:text-text-main'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Episode Grid */}
      <AnimatePresence mode="popLayout">
        {filteredEpisodes.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEpisodes.map((ep, idx) => (
              <motion.article
                key={ep.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
              >
                <Link
                  to={`/episode/${ep.slug}`}
                  className="group block rounded-xl border border-border bg-card hover:border-primary/30 p-5 h-full flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-wide">
                        {ep.category}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${difficultyStyle(ep.difficulty)}`}>
                        {ep.difficulty}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-sm font-bold text-text-main group-hover:text-primary transition-colors leading-snug mb-2">
                      {ep.title}
                    </h2>

                    {/* Description */}
                    <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
                      {ep.description}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
                    <span className="flex items-center gap-1 text-[11px] text-text-faint">
                      <Clock className="h-3 w-3" />
                      {ep.readTime}
                    </span>
                    <span className="text-[11px] font-semibold text-primary">
                      Read Story →
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 rounded-xl border border-border bg-card max-w-sm mx-auto flex flex-col items-center gap-3"
          >
            <AlertCircle className="h-8 w-8 text-text-faint" />
            <h3 className="font-semibold text-text-main">No Episodes Found</h3>
            <p className="text-xs text-text-muted px-4">
              Try a different search term or select another category.
            </p>
            <button
              onClick={() => { setSearchQuery(''); handleCategoryChange('All'); }}
              className="mt-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Episodes;
