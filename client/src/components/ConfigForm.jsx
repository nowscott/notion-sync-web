import React, { useState } from 'react';
import { Settings, Save, Eye, EyeOff, Trash2 } from 'lucide-react';

export const ConfigForm = ({ token, setToken, pageId, setPageId, onSave, onClear, className = "" }) => {
  const [showToken, setShowToken] = useState(false);

  return (
    <div className={`bg-white dark:bg-zinc-800 rounded-xl p-6 border border-zinc-200 dark:border-zinc-700 transition-all ${className}`}>
      <div className="flex items-center gap-2 mb-4 border-b border-zinc-100 dark:border-zinc-700 pb-3">
        <Settings className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
        <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">Notion 配置</h3>
      </div>
      
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400 block">
            Notion Integration Token
          </label>
          <div className="relative">
            <input 
              type={showToken ? "text" : "password"}
              value={token} 
              onChange={(e) => setToken(e.target.value)} 
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg py-2.5 px-3 pr-10 text-zinc-900 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              placeholder="secret_..."
            />
            <button
              type="button"
              onClick={() => setShowToken(!showToken)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
            >
              {showToken ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400 block">
            Notion Page ID
          </label>
          <input 
            type="text" 
            value={pageId} 
            onChange={(e) => setPageId(e.target.value)} 
            className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg py-2.5 px-3 text-zinc-900 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-mono text-sm"
            placeholder="32-char page ID (e.g. 123456...)"
          />
        </div>

        <div className="flex gap-2">
          <button 
            onClick={onSave} 
            className="flex-1 flex items-center justify-center gap-2 bg-zinc-100 dark:bg-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-600 text-zinc-700 dark:text-zinc-100 font-medium py-2.5 px-4 rounded-lg transition-all active:scale-[0.98] border border-zinc-200 dark:border-zinc-600"
          >
            <Save size={18} />
            <span>保存</span>
          </button>
          <button 
            onClick={onClear}
            title="清除配置"
            className="flex items-center justify-center gap-2 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 font-medium py-2.5 px-4 rounded-lg transition-all active:scale-[0.98] border border-red-200 dark:border-red-900/50"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
