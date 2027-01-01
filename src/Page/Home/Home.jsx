import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useSite from '../../Hook/useSite'
import PageBanner from '../../Shared/PageBanner/PageBanner'
import SectionTitle from '../../Shared/SectionTitle/SectionTitle'
import Grid from '../../Shared/Grid/Grid'
import SectorCards from '../../Shared/SectorCards/SectorCards'
import art from '../../assets/art.json'
import VideoSection from '../../Shared/VideoSection/VideoSection'

function CountUp({ end, lang }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let step = 0
    const timer = setInterval(() => {
      step += 1
      setValue(Math.round((end * step) / 50))
      if (step === 50) clearInterval(timer)
    }, 40)
    return () => clearInterval(timer)
  }, [end])

  return value.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', { useGrouping: false })
}

const extra = {
  bn: { stats: [[2024, '১১ ডিসেম্বর প্রতিষ্ঠিত'], [3, 'পরিকল্পিত ব্যবসায়িক খাত'], [8, 'মূল উদ্দেশ্য']], hero: ['৩টি খাত', 'ফ্যাশন, কৃষি, আবাসন', 'প্রতিষ্ঠিত', '১১ ডিসেম্বর ২০২৪'] },
  en: { stats: [[2024, 'Founded on 11 December'], [3, 'Business sectors planned'], [8, 'Key objectives']] },
}

const words = { bn: ['আমরা একসঙ্গে ', 'ফ্যাশন', ', ', 'কৃষি', ' ও ', 'আবাসন', ' খাতে উদ্যোগ গড়ে তুলছি।'], en: ['We unite members to build ', 'fashion', ', grow ', 'agriculture', ' and create ', 'real estate', ' ventures together.'] }
const pill = 'rounded-full border px-3.5'

export default function Home() {
  const { lang, c } = useSite()
  const text = c.home
  const { stats, hero } = extra[lang]
  let svg = art.hero
  if (hero) ['3 sectors', 'Fashion, Agro, Estate', 'Founded', '11 December 2024'].forEach((t, i) => (svg = svg.replace(`>${t}<`, `>${hero[i]}<`)))

  return (
    <PageBanner title={text.headline} sub={text.support} svg={svg}>
      <div className="mb-5 space-y-2 sm:space-x-2">
        <Link to={`/${lang}/contact`} className="btn">{text.ctaContact}</Link>
        <Link to={`/${lang}/about`} className="btn-line">{text.ctaAbout}</Link>
      </div>
      <Grid cols="md:grid-cols-3">
        {stats.map(([number, label]) => (
          <div key={label} className="card">
            <b className="block text-4xl text-[#c6ff00]">
              <CountUp end={number} lang={lang} />
            </b>
            {label}
          </div>
        ))}
      </Grid>
      <p className="mt-9 max-w-4xl text-xl leading-loose lg:text-3xl lg:leading-loose">
        {words[lang][0]}<span className={`${pill} border-[#4cc3ff] text-[#7fd4ff]`}>{words[lang][1]}</span>
        {words[lang][2]}<span className={`${pill} border-[#9a7bff] text-[#bda8ff]`}>{words[lang][3]}</span>
        {words[lang][4]}<span className={`${pill} border-[#ff78dc] text-[#ff9be5]`}>{words[lang][5]}</span>{words[lang][6]}
      </p>
      <SectionTitle>{text.sectorsTitle}</SectionTitle>
      <SectorCards lang={lang} c={c} />
      <SectionTitle>{text.visionTitle}</SectionTitle>
      <VideoSection />
      <div className="quote">{text.visionLead}<p className="mt-3"><Link to={`/${lang}/vision`} className="btn">{text.visionCta}</Link></p></div>
    </PageBanner>
  )
}