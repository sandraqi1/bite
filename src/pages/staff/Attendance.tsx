import { useState } from 'react'
import { Clock, LogIn, LogOut, CheckCircle2, CalendarDays } from 'lucide-react'
import { TopNav } from '../../components/TopNav'
import { Card, Button, Badge, cx } from '../../components/ui'
import { useApp } from '../../context/AppContext'

const staffLinks = [
  { to: '/app/chat', label: 'Team Chat' },
  { to: '/app/attendance', label: 'Attendance' },
  { to: '/app/menu', label: 'Menu' },
]

const history = [
  { day: 'Mon, Jun 23', in: '08:58 AM', out: '05:04 PM', hours: '8h 06m', status: 'Present' },
  { day: 'Fri, Jun 20', in: '09:02 AM', out: '05:00 PM', hours: '7h 58m', status: 'Present' },
  { day: 'Thu, Jun 19', in: '—', out: '—', hours: '0h', status: 'Absent' },
  { day: 'Wed, Jun 18', in: '08:45 AM', out: '04:50 PM', hours: '8h 05m', status: 'Present' },
]

export default function Attendance() {
  const { user, notify } = useApp()
  const [clockedIn, setClockedIn] = useState(false)
  const [since, setSince] = useState<string | null>(null)

  const toggle = () => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    if (!clockedIn) {
      setClockedIn(true)
      setSince(now)
      notify({ title: 'Clocked in', body: `Shift started at ${now}.`, kind: 'system' })
    } else {
      setClockedIn(false)
      notify({ title: 'Clocked out', body: `Shift ended at ${now}.`, kind: 'system' })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav links={staffLinks} />
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-extrabold text-ink-900">Attendance</h1>
        <p className="text-sm text-gray-400">Track your shifts, {user?.name?.split(' ')[0]}.</p>

        <Card className="mt-6 flex flex-col items-center justify-between gap-5 p-8 sm:flex-row">
          <div className="flex items-center gap-4">
            <span className={cx('grid h-16 w-16 place-items-center rounded-2xl', clockedIn ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400')}>
              <Clock className="h-8 w-8" />
            </span>
            <div>
              <p className="text-sm text-gray-400">Current status</p>
              <p className="text-2xl font-extrabold text-ink-900">{clockedIn ? 'On Shift' : 'Off Shift'}</p>
              {clockedIn && since && <p className="text-sm text-emerald-600">Since {since}</p>}
            </div>
          </div>
          <Button size="lg" variant={clockedIn ? 'danger' : 'primary'} onClick={toggle}>
            {clockedIn ? <><LogOut className="h-5 w-5" /> Clock Out</> : <><LogIn className="h-5 w-5" /> Clock In</>}
          </Button>
        </Card>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'This week', value: '32h 09m' },
            { label: 'Days present', value: '4 / 5' },
            { label: 'Punctuality', value: '98%' },
          ].map((s) => (
            <Card key={s.label} className="p-5">
              <p className="text-sm text-gray-400">{s.label}</p>
              <p className="mt-1 text-2xl font-extrabold text-ink-900">{s.value}</p>
            </Card>
          ))}
        </div>

        <Card className="mt-6 overflow-hidden">
          <div className="flex items-center gap-2 border-b border-gray-100 px-5 py-4 font-bold text-ink-900">
            <CalendarDays className="h-4 w-4 text-brand-500" /> Recent history
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wide text-gray-400">
                <th className="px-5 py-3 font-semibold">Day</th>
                <th className="px-5 py-3 font-semibold">Clock In</th>
                <th className="px-5 py-3 font-semibold">Clock Out</th>
                <th className="px-5 py-3 font-semibold">Hours</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.day} className="border-t border-gray-50">
                  <td className="px-5 py-3 font-medium text-ink-900">{h.day}</td>
                  <td className="px-5 py-3 text-gray-600">{h.in}</td>
                  <td className="px-5 py-3 text-gray-600">{h.out}</td>
                  <td className="px-5 py-3 text-gray-600">{h.hours}</td>
                  <td className="px-5 py-3">
                    <Badge color={h.status === 'Present' ? 'green' : 'red'}>
                      {h.status === 'Present' && <CheckCircle2 className="h-3 w-3" />} {h.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  )
}
