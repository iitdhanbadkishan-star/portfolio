import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layers, 
  RotateCw, 
  Grid, 
  TrendingUp, 
  Table2, 
  Activity, 
  Compass, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  BookOpen,
  HelpCircle,
  Hash,
  Sparkle,
  Binary,
  Split,
  Network,
  Sigma,
  Percent,
  Box,
  BarChart3
} from 'lucide-react';
import { Topic } from '../types';
import { topicsData } from '../data';

interface TopicsExplorerProps {
  onBookTopic: (topicTitle: string, classLevel: 'Class 11' | 'Class 12') => void;
}

// Icon helper mapping
const iconMap: Record<string, React.ComponentType<any>> = {
  Layers: Layers,
  RotateCw: RotateCw,
  Grid: Grid,
  TrendingUp: TrendingUp,
  Table2: Table2,
  Activity: Activity,
  Compass: Compass,
  Sparkles: Sparkles,
  Binary: Binary,
  Split: Split,
  Network: Network,
  Sigma: Sigma,
  Percent: Percent,
  Box: Box,
  BarChart3: BarChart3,
  Hash: Hash
};

export default function TopicsExplorer({ onBookTopic }: TopicsExplorerProps) {
  const [selectedClass, setSelectedClass] = useState<'All' | 'Class 11' | 'Class 12'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(null);

  const filteredTopics = topicsData.filter((topic) => {
    const matchesClass = selectedClass === 'All' || topic.classLevel === selectedClass;
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          topic.subTopics.some(st => st.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesClass && matchesSearch;
  });

  const toggleExpand = (id: string) => {
    if (expandedTopicId === id) {
      setExpandedTopicId(null);
    } else {
      setExpandedTopicId(id);
    }
  };

  const getDifficultyStyles = (difficulty: Topic['difficulty']) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Hard':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      default:
        return 'bg-neutral-50 text-neutral-600 border-neutral-100';
    }
  };

  return (
    <div className="space-y-8" id="topics-section-container">
      {/* Category Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-neutral-200/80 shadow-sm">
        {/* Class Level Tabs */}
        <div className="flex gap-1.5 p-1 bg-neutral-100 rounded-lg w-fit" id="topics-class-tabs">
          {(['All', 'Class 11', 'Class 12'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedClass(tab)}
              className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${
                selectedClass === tab
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
              id={`tab-topics-${tab.replace(' ', '').toLowerCase()}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Live Search input */}
        <div className="relative flex-1 max-w-sm" id="topics-search-wrapper">
          <input
            type="text"
            placeholder="Search topics (e.g. Calculus, Limits)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3.5 py-1.5 text-xs outline-none focus:border-blue-500 focus:bg-white transition-all pl-9 text-neutral-800"
            id="topics-search-input"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.637 10.635Z" />
            </svg>
          </span>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 text-xs font-semibold"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="topics-grid">
        <AnimatePresence mode="popLayout">
          {filteredTopics.map((topic) => {
            const IconComponent = iconMap[topic.iconName] || BookOpen;
            const isExpanded = expandedTopicId === topic.id;

            return (
              <motion.div
                key={topic.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col justify-between bg-white rounded-2xl border border-neutral-200/90 shadow-sm hover:shadow-md transition-all hover:border-neutral-300 p-6 relative overflow-hidden"
                id={`topic-card-${topic.id}`}
              >
                <div>
                  {/* Card Header Info */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-600 px-2.5 py-1 bg-blue-50 rounded-full">
                      {topic.classLevel}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getDifficultyStyles(topic.difficulty)}`}>
                      {topic.difficulty} level
                    </span>
                  </div>

                  {/* Title & Icon */}
                  <div className="flex items-start gap-4 mb-3">
                    <div className="rounded-xl bg-neutral-50 p-3 text-neutral-700 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors border border-neutral-100">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-900 group-hover:text-blue-700 transition-colors font-sans text-base leading-snug">
                        {topic.title}
                      </h4>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-neutral-500 leading-relaxed mb-4">
                    {topic.description}
                  </p>
                </div>

                {/* Interactive Sub-topics Panel */}
                <div className="mt-2 border-t border-neutral-100 pt-3">
                  <button
                    onClick={() => toggleExpand(topic.id)}
                    className="flex items-center justify-between w-full text-xs font-semibold text-neutral-600 hover:text-neutral-900 transition-colors"
                    id={`btn-expand-${topic.id}`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Sparkle className="h-3 w-3 text-amber-500" />
                      View Syllabus Coverage
                    </span>
                    {isExpanded ? <ChevronUp className="h-4 w-4 text-neutral-400" /> : <ChevronDown className="h-4 w-4 text-neutral-400" />}
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 pb-1 pl-1">
                          {topic.subTopics.map((sub, idx) => (
                            <li key={idx} className="flex items-start gap-1.5 text-xs text-neutral-500">
                              <span className="text-neutral-400 font-mono text-[10px] mt-0.5">0{idx + 1}.</span>
                              <span className="text-neutral-600 font-sans">{sub}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

               </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredTopics.length === 0 && (
          <div className="col-span-full py-12 text-center bg-white rounded-2xl border border-neutral-200/80" id="no-topics-found">
            <HelpCircle className="h-8 w-8 text-neutral-300 mx-auto mb-3" />
            <h5 className="font-semibold text-neutral-700">No matching topics found</h5>
            <p className="text-xs text-neutral-400 mt-1 max-w-sm mx-auto">
              Try choosing another class level filter or clearing the search query.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
