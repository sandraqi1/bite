import { useState } from 'react'
import { Search, Send, Hash, Phone, Video, Info, Paperclip, Smile, Users } from 'lucide-react'
import { TopNav } from '../../components/TopNav'
import { Avatar, cx } from '../../components/ui'
import { chatChannels, chatDirect, chatMessages, avatar } from '../../data/seed'
import { useApp } from '../../context/AppContext'

const staffLinks = [
  { to: '/app/chat', label: 'Team Chat' },
  { to: '/app/attendance', label: 'Attendance' },
  { to: '/app/menu', label: 'Menu' },
]

interface Msg {
  id: number
  from: string
  img: string
  me: boolean
  text: string
  time: string
}

export default function Chat() {
  const { user } = useApp()
  const [active, setActive] = useState('kitchen')
  const [messages, setMessages] = useState<Msg[]>(chatMessages)
  const [text, setText] = useState('')

  const activeChannel = chatChannels.find((c) => c.id === active)
  const activeDm = chatDirect.find((c) => c.id === active)
  const title = activeChannel?.name ?? activeDm?.name ?? 'Kitchen Team'

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    setMessages((p) => [
      ...p,
      {
        id: Date.now(),
        from: 'You',
        img: user?.avatar ?? avatar(33),
        me: true,
        text: text.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ])
    setText('')
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <TopNav links={staffLinks} />
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        <div className="grid h-[calc(100vh-9rem)] grid-cols-1 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-card md:grid-cols-[300px_1fr]">
          {/* Sidebar */}
          <div className="hidden flex-col border-r border-gray-100 md:flex">
            <div className="border-b border-gray-100 p-4">
              <p className="text-lg font-extrabold text-ink-900">Messages</p>
              <div className="relative mt-3">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input placeholder="Search conversations..." className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-400" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-2">
              <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-gray-400">Channels</p>
              {chatChannels.map((c) => (
                <button key={c.id} onClick={() => setActive(c.id)} className={cx('flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition', active === c.id ? 'bg-brand-50' : 'hover:bg-gray-50')}>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand-600"><Hash className="h-5 w-5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between"><span className="font-semibold text-ink-900">{c.name}</span><span className="text-[11px] text-gray-400">{c.time}</span></span>
                    <span className="block truncate text-xs text-gray-400">{c.preview}</span>
                  </span>
                </button>
              ))}
              <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-gray-400">Direct Messages</p>
              {chatDirect.map((c) => (
                <button key={c.id} onClick={() => setActive(c.id)} className={cx('flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition', active === c.id ? 'bg-brand-50' : 'hover:bg-gray-50')}>
                  <Avatar src={c.img} alt={c.name} size={40} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between"><span className="font-semibold text-ink-900">{c.name}</span><span className="text-[11px] text-gray-400">{c.time}</span></span>
                    <span className="block truncate text-xs text-gray-400">{c.preview}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Conversation */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand-600">{activeDm ? <Avatar src={activeDm.img} alt={title} size={40} /> : <Users className="h-5 w-5" />}</span>
                <div>
                  <p className="font-bold text-ink-900">{title}</p>
                  <p className="text-xs text-emerald-500">● {activeChannel ? '8 members · 3 online' : 'Active now'}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-gray-400">
                <button className="grid h-9 w-9 place-items-center rounded-lg hover:bg-gray-50"><Phone className="h-4 w-4" /></button>
                <button className="grid h-9 w-9 place-items-center rounded-lg hover:bg-gray-50"><Video className="h-4 w-4" /></button>
                <button className="grid h-9 w-9 place-items-center rounded-lg hover:bg-gray-50"><Info className="h-4 w-4" /></button>
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50/50 p-5">
              <div className="text-center"><span className="rounded-full bg-gray-200 px-3 py-1 text-[11px] font-medium text-gray-500">Today</span></div>
              {messages.map((m) => (
                <div key={m.id} className={cx('flex items-end gap-2.5', m.me && 'flex-row-reverse')}>
                  <Avatar src={m.img} alt={m.from} size={32} />
                  <div className={cx('max-w-[70%]', m.me && 'text-right')}>
                    {!m.me && <p className="mb-1 text-xs font-semibold text-gray-500">{m.from}</p>}
                    <div className={cx('inline-block rounded-2xl px-4 py-2.5 text-sm', m.me ? 'rounded-br-md bg-brand-500 text-white' : 'rounded-bl-md bg-white text-ink-800 shadow-card')}>
                      {m.text}
                    </div>
                    <p className="mt-1 text-[11px] text-gray-400">{m.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={send} className="flex items-center gap-2 border-t border-gray-100 p-3">
              <button type="button" className="grid h-10 w-10 place-items-center rounded-xl text-gray-400 hover:bg-gray-50"><Paperclip className="h-5 w-5" /></button>
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder={`Message ${title}...`} className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:bg-white" />
              <button type="button" className="grid h-10 w-10 place-items-center rounded-xl text-gray-400 hover:bg-gray-50"><Smile className="h-5 w-5" /></button>
              <button type="submit" className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500 text-white hover:bg-brand-600"><Send className="h-4 w-4" /></button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
