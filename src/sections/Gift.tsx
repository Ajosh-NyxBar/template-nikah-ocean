import { useState } from 'react'
import { motion } from 'framer-motion'
import OrnamentDivider from '../components/OrnamentDivider'
import { Copy, CreditCard, Wallet, QrCode } from 'lucide-react'

const gifts = [
  { type: 'Bank BCA', number: '8670123456', name: 'Amara Putri Lautan', icon: CreditCard },
  { type: 'Bank Mandiri', number: '1300012345678', name: 'Rehan Bahari Samudra', icon: CreditCard },
  { type: 'GoPay / OVO', number: '081234567890', name: 'Amara Putri', icon: Wallet },
]

export default function Gift() {
  const [copied, setCopied] = useState<number | null>(null)

  const copy = (text: string, i: number) => {
    navigator.clipboard.writeText(text)
    setCopied(i)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section id="gift" className="py-24 px-4 sm:px-6" style={{
      background: 'linear-gradient(180deg, #0F4C75 0%, #1a5f8a 50%, #0F4C75 100%)'
    }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-ocean-gold text-xs tracking-[0.3em] uppercase font-sans mb-3">Wedding Gift</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white">Hadiah Digital</h2>
          <OrnamentDivider light />
          <p className="text-ocean-aqua/60 text-sm font-sans max-w-md mx-auto">
            Kehadiran dan doa restu Anda adalah hadiah terbaik. Namun jika ingin memberikan tanda kasih:
          </p>
        </div>

        {/* QRIS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-ocean rounded-3xl p-8 ocean-shadow text-center mb-8 max-w-xs mx-auto"
        >
          <div className="flex items-center justify-center mb-4">
            <QrCode className="w-5 h-5 text-ocean-gold mr-2" />
            <h3 className="font-display text-lg text-white">QRIS</h3>
          </div>
          <div className="w-44 h-44 mx-auto rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(234,249,255,0.08)', border: '1px solid rgba(187,225,250,0.15)' }}
          >
            <div className="text-center">
              <QrCode className="w-14 h-14 text-ocean-aqua/20 mx-auto mb-2" />
              <p className="text-xs text-ocean-aqua/40 font-sans">Scan QR Code</p>
            </div>
          </div>
          <p className="text-xs text-ocean-aqua/40 font-sans mt-4">Scan untuk pembayaran via QRIS</p>
        </motion.div>

        {/* Bank cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
          {gifts.map((gift, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-ocean rounded-2xl p-6 ocean-shadow text-center"
            >
              <gift.icon className="w-7 h-7 text-ocean-gold mx-auto mb-3" />
              <h4 className="text-xs font-sans font-medium text-ocean-aqua/60 uppercase tracking-wider mb-2">{gift.type}</h4>
              <p className="font-display text-lg text-white mb-1">{gift.number}</p>
              <p className="text-xs text-ocean-aqua/50 font-sans mb-4">a.n. {gift.name}</p>
              <button
                onClick={() => copy(gift.number, i)}
                className="inline-flex items-center px-4 py-2 rounded-full text-xs tracking-wide transition-all"
                style={{ border: '1px solid rgba(212,175,55,0.3)', color: '#D4AF37' }}
              >
                <Copy className="w-3 h-3 mr-1.5" />
                {copied === i ? 'Tersalin!' : 'Salin'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
