import { useState, useEffect } from 'react'
import { ConfigForm } from './components/ConfigForm'
import { ChatInput } from './components/ChatInput'
import { SyncStatus } from './components/SyncStatus'
import { Send, Settings, PenTool, X } from 'lucide-react'

function App() {
  const [token, setToken] = useState('')
  const [pageId, setPageId] = useState('')
  const [content, setContent] = useState('')
  const [status, setStatus] = useState('idle') // idle, syncing, success, error
  const [error, setError] = useState('')
  const [isConfigOpen, setIsConfigOpen] = useState(false)

  useEffect(() => {
    const storedToken = localStorage.getItem('notion_token')
    const storedPageId = localStorage.getItem('notion_page_id')
    if (storedToken) setToken(storedToken)
    if (storedPageId) setPageId(storedPageId)
  }, [])

  const handleSaveConfig = () => {
    localStorage.setItem('notion_token', token)
    localStorage.setItem('notion_page_id', pageId)
    setIsConfigOpen(false) // Save and close
  }

  const handleClearConfig = () => {
    if (confirm('确定要清除本地保存的配置吗？')) {
      localStorage.removeItem('notion_token')
      localStorage.removeItem('notion_page_id')
      setToken('')
      setPageId('')
    }
  }

  const handleSync = async () => {
    if (!token || !pageId) {
        setIsConfigOpen(true);
        setStatus('error');
        setError('请先配置 Notion Token 和 Page ID');
        return;
    }

    if (!content) {
      setStatus('error')
      setError('请输入内容')
      return
    }

    setStatus('syncing')
    setError('')

    try {
      const response = await fetch('/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token,
          pageId,
          content,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || '同步失败')
      }

      setStatus('success')
      setContent('') 
      
      setTimeout(() => {
        setStatus('idle')
      }, 5000)

    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-600 dark:selection:text-indigo-200 transition-colors duration-300 flex flex-col">
      
      {/* Navbar */}
      <nav className="w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-lg shadow-indigo-600/20">
                    <PenTool size={20} />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-emerald-600 dark:from-indigo-400 dark:to-emerald-400 bg-clip-text text-transparent">
                    Notion Sync
                </h1>
            </div>

            <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsConfigOpen(true)}
                    className="p-2 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 transition-all hover:text-indigo-600 dark:hover:text-indigo-400"
                    title="设置"
                  >
                    <Settings size={20} />
                  </button>
            </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 flex flex-col gap-6">
          <div className="flex-1 flex flex-col">
            <ChatInput 
              content={content} 
              setContent={setContent} 
            />
          </div>

          <div className="mt-auto">
              <button 
                onClick={handleSync}
                disabled={status === 'syncing' || !content.trim()}
                className={`
                  w-full py-4 px-6 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 transition-all shadow-lg
                  ${status === 'syncing' || !content.trim()
                    ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500 cursor-not-allowed border border-zinc-300 dark:border-zinc-700' 
                    : 'bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-indigo-500/20 hover:shadow-indigo-500/30 active:scale-[0.99]'}
                `}
              >
                {status === 'syncing' ? (
                  <>
                    <span className="animate-pulse">同步中...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>同步到 Notion</span>
                  </>
                )}
              </button>

              <SyncStatus status={status} error={error} />
          </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-zinc-200 dark:border-zinc-800 text-center text-zinc-500 text-sm">
        <p>Designed by <span className="font-semibold text-zinc-700 dark:text-zinc-300">nowscott</span></p>
      </footer>

      {/* Settings Modal */}
      {isConfigOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 dark:bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-md animate-in zoom-in-95 duration-200">
                <button 
                    onClick={() => setIsConfigOpen(false)}
                    className="absolute -top-12 right-0 md:-right-12 p-2 text-white/80 hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>
                <ConfigForm 
                  token={token} 
                  setToken={setToken} 
                  pageId={pageId} 
                  setPageId={setPageId} 
                  onSave={handleSaveConfig} 
                  onClear={handleClearConfig}
                  className="shadow-2xl ring-1 ring-zinc-900/5"
                />
            </div>
        </div>
      )}

    </div>
  )
}

export default App
