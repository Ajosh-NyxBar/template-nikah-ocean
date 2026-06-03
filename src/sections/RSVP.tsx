import { useState } from 'react'
import { motion } from 'framer-motion'
import OrnamentDivider from '../components/OrnamentDivider'
import WaveDivider from '../components/WaveDivider'
import { Send, Check } from 'lucide-react'

export default function RSVP() {
  const [form, setForm] = useState({ name: '', attendance: 'hadir', guests: '1', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      <WaveDivider color="#EAF9FF" />
      <section id="rsvp" className="py-24 px-4 sm:px-6" style={{
        background: 'linear-gradient(180deg, #EAF9FF 0%, #BBE1FA 50%, #EAF9FF 100%)'
      }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-ocean-deep text-xs tracking-[0.3em] uppercase font-sans mb-3">RSVP</p>
            <h2 className="font-display text-4xl sm:text-5xl text-ocean-deep">Konfirmasi Kehadiran</h2>
            <OrnamentDivider />
          </div>

          <div className="max-w-lg mx-auto">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center rounded-3xl p-12 ocean-shadow-lg"
                style={{ background: 'rgba(255,252,247,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(50,130,184,0.15)' }}
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(50,130,184,0.1)' }}
                >
                  <Check className="w-8 h-8 text-ocean-blue" />
                </div>
                <h3 className="font-display text-2xl text-ocean-deep mb-2">Terima Kasih!</h3>
                <p className="text-sm text-ocean-dark/60 font-sans">
                  Konfirmasi kehadiran Anda telah kami terima. Kami sangat menantikan kehadiran Anda.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-3xl p-8 sm:p-10 ocean-shadow-lg space-y-6"
                style={{ background: 'rgba(255,252,247,0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(50,130,184,0.12)' }}
              >
                <div>
                  <label className="block text-xs text-ocean-dark/50 uppercase tracking-widest mb-2 font-sans">Nama Lengkap</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
                    className="w-full rounded-xl py-3.5 px-4 text-ocean-dark font-sans text-sm focus:outline-none focus:ring-2 transition-all placeholder:text-ocean-dark/30"
                    style={{ background: 'rgba(234,249,255,0.5)', border: '1px solid rgba(50,130,184,0.15)' }}
                    placeholder="Masukkan nama Anda"
                  />
                </div>

                <div>
                  <label className="block text-xs text-ocean-dark/50 uppercase tracking-widest mb-2 font-sans">Kehadiran</label>
                  <div className="flex gap-4">
                    {[{ v: 'hadir', l: 'Hadir' }, { v: 'tidak', l: 'Berhalangan' }].map((opt) => (
                      <button key={opt.v} type="button" onClick={() => setForm({ ...form, attendance: opt.v })}
                        className={`flex-1 py-3.5 rounded-xl text-xs tracking-widest uppercase transition-all font-sans ${
                          form.attendance === opt.v
                            ? 'text-ocean-blue'
                            : 'text-ocean-dark/40'
                        }`}
                        style={{
                          background: form.attendance === opt.v ? 'rgba(50,130,184,0.1)' : 'rgba(234,249,255,0.4)',
                          border: form.attendance === opt.v ? '1px solid rgba(50,130,184,0.4)' : '1px solid rgba(50,130,184,0.1)',
                        }}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                </div>

                {form.attendance === 'hadir' && (
                  <div>
                    <label className="block text-xs text-ocean-dark/50 uppercase tracking-widest mb-2 font-sans">Jumlah Tamu</label>
                    <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full rounded-xl py-3.5 px-4 text-ocean-dark font-sans text-sm focus:outline-none focus:ring-2"
                      style={{ background: 'rgba(234,249,255,0.5)', border: '1px solid rgba(50,130,184,0.15)' }}
                    >
                      <option value="1">1 Orang</option>
                      <option value="2">2 Orang</option>
                      <option value="3">3 Orang</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs text-ocean-dark/50 uppercase tracking-widest mb-2 font-sans">Ucapan</label>
                  <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={3}
                    className="w-full rounded-xl py-3.5 px-4 text-ocean-dark font-sans text-sm focus:outline-none focus:ring-2 resize-none placeholder:text-ocean-dark/30"
                    style={{ background: 'rgba(234,249,255,0.5)', border: '1px solid rgba(50,130,184,0.15)' }}
                    placeholder="Tulis ucapan untuk kedua mempelai..."
                  />
                </div>

                <button type="submit"
                  className="w-full flex items-center justify-center py-4 rounded-xl text-white text-xs tracking-[0.2em] uppercase transition-all"
                  style={{ background: 'linear-gradient(135deg, #0F4C75, #3282B8)' }}
                >
                  <Send className="w-3.5 h-3.5 mr-2" /> Kirim Konfirmasi
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      <WaveDivider flip color="#0F4C75" />
    </div>
  )
}
