import { Link } from 'react-router-dom'
import Grid from '../Grid/Grid'

const icons = {
  fashion: 'M22 14l10 6q8 4 16 0l10-6 14 14-10 9-4-4v33H22V33l-4 4L8 28z',
  agro: 'M40 68V36M40 46C20 48 14 34 14 20c18 0 28 8 26 26M40 36c0-18 12-26 28-26 0 18-10 28-28 26',
  'real-estate': 'M12 68V30L40 12l28 18v38zM30 68V48h20v20M22 36h8M50 36h8',
}

export default function SectorCards({ lang, c }) {
  const text = c.business
  return (
    <Grid cols="md:grid-cols-3">
      {text.sectors.map(sector => (
        <Link key={sector.slug} to={`/${lang}/business/${sector.slug}`} className="card block">
          <div className="mb-3 flex h-32 items-center justify-center rounded-xl bg-[radial-gradient(circle,#8b6bffcc,#2b5bff44_45%,transparent_75%),linear-gradient(#0f0c24,#0f0c24)]">
            <svg viewBox="0 0 80 80" className="w-16" fill="none" stroke="#fff" strokeWidth="2.5"><path d={icons[sector.slug]} /></svg>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs">{text.statusPlanned}</span>
          <h3 className="mt-3 text-lg font-semibold">{sector.title}</h3>
          <p>{sector.short}</p>
          <b className="text-[#b9a6ff]">{c.common.learnMore}</b>
        </Link>
      ))}
    </Grid>
  )
}
