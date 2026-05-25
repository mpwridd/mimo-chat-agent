'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Loader2, Square, Paperclip, Mic, Image as ImageIcon, Sparkles } from 'lucide-react'

interface Props {
  onSend: (message: string) => void
  isLoading: boolean
  onStop?: () => void
}

export default function ChatInput({ onSend, isLoading, onStop }: Props) {
  const [input, setInput] = useState('')
  const [focused, setFocused] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 180) + 'px'
    }
  }, [input])

  const handleSubmit = () => {
    if (!input.trim() || isLoading) return
    onSend(input.trim())
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const charCount = input.length
  const maxChars = 4000

  return (
    <div className="px-4 pb-4 pt-2">
      <div className="max-w-3xl mx-auto">
        {/* Input Container */}
        <div className={`relative rounded-2xl transition-all duration-300 ${
          focused
            ? 'bg-white/[0.06] border-violet-500/30 shadow-lg shadow-violet-500/5'
            : 'bg-white/[0.03] border-white/[0.08]'
        } border`}>
          {/* Top toolbar */}
          <div className="flex items-center gap-1 px-3 pt-2 pb-1">
            <button className="p-1.5 rounded-lg text-zinc-600 hover:text-zinc-400 hover:bg-white/[0.05] transition-colors" title="Attach file">
              <Paperclip className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg text-zinc-600 hover:text-zinc-400 hover:bg-white/[0.05] transition-colors" title="Add image">
              <ImageIcon className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg text-zinc-600 hover:text-zinc-400 hover:bg-white/[0.05] transition-colors" title="Voice input">
              <Mic className="w-4 h-4" />
            </button>
            <div className="flex-1" />
            {input.length > 0 && (
              <span className={`text-[11px] tabular-nums ${charCount > maxChars ? 'text-red-400' : 'text-zinc-600'}`}>
                {charCount}/{maxChars}
              </span>
            )}
          </div>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Ask me anything..."
            rows={1}
            className="w-full bg-transparent px-4 py-2 text-[15px] text-zinc-200 placeholder:text-zinc-600 focus:outline-none resize-none leading-relaxed"
            disabled={isLoading}
            style={{ minHeight: '24px', maxHeight: '180px' }}
          />

          {/* Bottom bar */}
          <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20">
                <Sparkles className="w-3 h-3 text-violet-400" />
                <span className="text-[11px] font-medium text-violet-400">Mimo V2.5 Pro</span>
              </div>
              <span className="text-[11px] text-zinc-700">Shift+Enter for new line</span>
            </div>

            {/* Send button */}
            <button
              onClick={isLoading ? onStop : handleSubmit}
              disabled={!isLoading && (!input.trim() || charCount > maxChars)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isLoading
                  ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30'
                  : input.trim()
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-500/20'
                    : 'bg-white/[0.03] text-zinc-600 border border-white/[0.06] cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <>
                  <Square className="w-3.5 h-3.5" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-[11px] text-zinc-700 mt-2.5">
          Mimo AI can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  )
}
