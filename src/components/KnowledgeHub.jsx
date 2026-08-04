import React, { useState } from 'react';
import { KNOWLEDGE_BASE } from '../utils/knowledgeData';
import { BookOpen, Search, Bookmark, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function KnowledgeHub() {
  const [search, setSearch] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState(1);

  const filteredTopics = KNOWLEDGE_BASE.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.summary.toLowerCase().includes(search.toLowerCase()) ||
      item.badge.toLowerCase().includes(search.toLowerCase())
  );

  const activeTopic = KNOWLEDGE_BASE.find((t) => t.id === selectedTopicId) || KNOWLEDGE_BASE[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              <span>Smart BMS Engineering Knowledge Engine</span>
            </h2>
            <p className="text-xs text-slate-400">
              Interactive reference manual for all 21 topics from the Smart BMS Project Notes
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search EV & BMS topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 transition-all"
            />
          </div>
        </div>

        {/* Layout: Sidebar Topic List + Detailed View */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4">
          {/* Topic List */}
          <div className="md:col-span-4 space-y-2 max-h-[550px] overflow-y-auto pr-1">
            {filteredTopics.map((topic) => (
              <div
                key={topic.id}
                onClick={() => setSelectedTopicId(topic.id)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  selectedTopicId === topic.id
                    ? 'bg-slate-800 border-cyan-400 shadow-md text-white'
                    : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:bg-slate-900 hover:border-slate-700'
                }`}
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-800">
                    {topic.badge}
                  </span>
                  <div className="text-xs font-bold leading-snug">{topic.title}</div>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 ${selectedTopicId === topic.id ? 'text-cyan-400' : 'text-slate-600'}`} />
              </div>
            ))}
          </div>

          {/* Topic Content View */}
          <div className="md:col-span-8 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-5">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-cyan-950 text-cyan-300 border border-cyan-800/50">
                {activeTopic.badge}
              </span>
              <h3 className="text-xl font-bold text-slate-100 mt-2">{activeTopic.title}</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{activeTopic.summary}</p>
            </div>

            <div className="space-y-4">
              {activeTopic.sections.map((sec, idx) => (
                <div key={idx} className="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
                  <h4 className="text-xs font-bold text-cyan-400 font-mono uppercase tracking-wider flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{sec.subtitle}</span>
                  </h4>
                  <p className="text-xs text-slate-300 whitespace-pre-line leading-relaxed font-sans">
                    {sec.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
