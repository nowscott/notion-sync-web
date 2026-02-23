import React from 'react';
import { FileText } from 'lucide-react';

export const ChatInput = ({ content, setContent }) => {
  return (
    <div className="bg-white dark:bg-zinc-800 rounded-xl p-6 shadow-lg border border-zinc-200 dark:border-zinc-700 transition-all hover:border-zinc-300 dark:hover:border-zinc-600 flex-1 flex flex-col">
      <div className="flex items-center gap-2 mb-4 border-b border-zinc-100 dark:border-zinc-700 pb-3">
        <FileText className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
        <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">内容输入</h3>
      </div>
      
      <div className="flex-1 flex flex-col">
        <textarea 
          value={content} 
          onChange={(e) => setContent(e.target.value)} 
          className="w-full flex-1 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg p-4 text-zinc-900 dark:text-zinc-300 placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-mono text-sm resize-none leading-relaxed"
          placeholder="# 示例文章标题&#10;&#10;这是一段包含公式的文章：&#10;&#10;爱因斯坦的质能方程是 $E=mc^2$。&#10;&#10;代码示例：&#10;```javascript&#10;console.log('Hello');&#10;```"
        />
      </div>
    </div>
  );
};
