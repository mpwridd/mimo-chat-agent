'use client'

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { Copy, Check, ThumbsUp, ThumbsDown, Sparkles, User, RotateCcw } from 'lucide-react'

interface Props {
  role: 'user' | 'assistant'
  content: string
  timestamp?: string
  isLast?: boolean
}

export default function ChatMessage({ role, content, timestamp, isLast }: Props) {
  const [copied, setCopied] = useState(false)
  const isUser = role === 'user'

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`group message-enter ${isUser ? 'flex justify-end' : 'flex gap-4'} mb-6`}>
      {/* AI Avatar */}
      {!isUser && (
        <div className="flex-shrink-0 mt-1">
          <div className="relative">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#0a0a0f]" />
          </div>
        </div>
      )}

      {/* Message Content */}
      <div className={`max-w-[75%] ${isUser ? 'order-1' : 'flex-1 max-w-3xl'}`}>
        {/* Name */}
        {!isUser && (
          <p className="text-xs font-semibold text-violet-400 mb-1.5 flex items-center gap-1.5">
            Mimo AI
            <span className="text-zinc-700">·</span>
            <span className="text-zinc-600 font-normal">v2.5 Pro</span>
          </p>
        )}

        {/* Bubble */}
        <div className={`relative rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-br-md shadow-lg shadow-violet-500/10'
            : 'bg-white/[0.04] border border-white/[0.06] text-zinc-200 rounded-bl-md'
        }`}>
          {isUser ? (
            <p className="text-[14px] leading-relaxed whitespace-pre-wrap">{content}</p>
          ) : (
            <div className="prose-chat text-[14px] leading-relaxed">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className={`flex items-center gap-1 mt-1.5 ${isUser ? 'justify-end' : ''}`}>
          {timestamp && (
            <span className="text-[11px] text-zinc-600 mr-2">{timestamp}</span>
          )}
          
          {/* Copy button */}
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md text-zinc-600 hover:text-zinc-400 hover:bg-white/[0.05] transition-all opacity-0 group-hover:opacity-100"
            title="Copy"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          {/* AI-specific actions */}
          {!isUser && (
            <>
              <button className="p-1.5 rounded-md text-zinc-600 hover:text-zinc-400 hover:bg-white/[0.05] transition-all opacity-0 group-hover:opacity-100" title="Good response">
                <ThumbsUp className="w-3.5 h-3.5" />
              </button>
              <button className="p-1.5 rounded-md text-zinc-600 hover:text-zinc-400 hover:bg-white/[0.05] transition-all opacity-0 group-hover:opacity-100" title="Bad response">
                <ThumbsDown className="w-3.5 h-3.5" />
              </button>
              <button className="p-1.5 rounded-md text-zinc-600 hover:text-zinc-400 hover:bg-white/[0.05] transition-all opacity-0 group-hover:opacity-100" title="Regenerate">
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex-shrink-0 mt-1 ml-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      )}
    </div>
  )
}
