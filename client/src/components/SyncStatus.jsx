import React from 'react';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

export const SyncStatus = ({ status, error }) => {
  if (status === 'idle') return null;

  const statusConfig = {
    syncing: {
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      text: 'text-amber-600 dark:text-amber-400',
      icon: <Loader2 className="w-5 h-5 animate-spin" />,
      message: '正在同步到 Notion...'
    },
    success: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      text: 'text-emerald-600 dark:text-emerald-400',
      icon: <CheckCircle className="w-5 h-5" />,
      message: '同步成功！内容已添加到页面。'
    },
    error: {
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
      text: 'text-red-600 dark:text-red-400',
      icon: <AlertCircle className="w-5 h-5" />,
      message: `同步失败: ${error}`
    }
  };

  const config = statusConfig[status] || statusConfig.error;

  return (
    <div className={`mt-4 p-4 rounded-lg border flex items-start gap-3 ${config.bg} ${config.border} ${config.text} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className="mt-0.5 shrink-0">
        {config.icon}
      </div>
      <div className="text-sm font-medium leading-relaxed">
        {config.message}
      </div>
    </div>
  );
};
