import { useState } from 'react'
import { motion } from 'framer-motion'
import OrnamentDivider from '../components/OrnamentDivider'
import { Waves, Send } from 'lucide-react'

interface Wish { id: number; name: string; message: string; date: string }

const initialWishes: Wish[] = [
  { id: 1, name: 'Keluarga Besar Samudra', message: 'Selamat menempuh hidup baru! Semoga pernikahan kalian menjadi pelabuhan cinta yang damai selamanya. Barakallahu lakuma!', date: '20 Des 2026' },
  { id: 2, name: 'Bpk. H. Lautan Biru', message: 'Seperti ombak yang selalu kembali ke pantai, semoga cinta kalian selalu kembali satu sama lain. Aamiin.', date: '19 Des 2026' },
  { id: 3, name: 'Sahabat Karib', message: 'Finally! Happy wedding day Amara & Rehan! Kalian seperti ikan dan laut, tidak bisa dipisahkan. Love you both!', date: '18 Des 2026' },
]

export default function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>(initialWishes)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) return
    setWishes([{ id: Date.now(), name: name.trim(), message: message.trim(), date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) }, ...wishes])
    setName('')
    setMessage('')
  }

  return (
    <section className="py-24 px-4 sm:px-6" style={{
      background: 'linear-gradient(180deg, #0F4C75 0%, #1a5f8a 50%, #0F4C75 100%)'
    }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-ocean-gold text-xs tracking-[0.3em] uppercase font-sans mb-3">Wishes</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white">Ucapan & Doa</h2>
          <OrnamentDivider light />
        </div>

        {/* Form */}
        <form onSubmit={submit} className="glass-ocean rounded-2xl p-6 ocean-shadow mb-8 max-w-lg mx-auto space-y-4">
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama Anda" required
            className="w-full bg-transparent py-2.5 px-4 text-white font-sans text-sm focus:outline-none placeholder:text-ocean-aqua/30"
            style={{ borderBottom: '1px solid rgba(187,225,250,0.15)' }}
          />
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tulis ucapan terbaik Anda..." rows={3} required
            className="w-full bg-transparent py-2.5 px-4 text-white font-sans text-sm focus:outline-none resize-none placeholder:text-ocean-aqua/30"
            style={{ borderBottom: '1px solid rgba(187,225,250,0.15)' }}
          />
          <button type="submit"
            className="inline-flex items-center px-6 py-2.5 rounded-full text-xs tracking-widest uppercase transition-all"
            style={{ border: '1px solid rgba(212,175,55,0.3)', color: '#D4AF37' }}
          >
            <Send className="w-3 h-3 mr-2" /> Kirim Ucapan
          </button>
        </form>

        {/* Wish cards - floating like paper boats */}
        <div className="max-w-lg mx-auto space-y-4 max-h-[420px] overflow-y-auto pr-2">
          {wishes.map((wish, i) => (
            <motion.div key={wish.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-ocean rounded-2xl p-5 ocean-shadow"
            >
              <div className="flex items-start space-x-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)' }}
                >
                  <Waves className="w-4 h-4 text-ocean-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-sans text-sm font-medium text-white">{wish.name}</h4>
                    <span className="text-xs text-ocean-aqua/40 font-sans">{wish.date}</span>
                  </div>
                  <p className="text-sm text-ocean-aqua/70 font-sans leading-relaxed">{wish.message}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
