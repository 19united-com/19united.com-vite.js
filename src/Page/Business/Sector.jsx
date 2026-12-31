import { Link, Navigate, useParams } from 'react-router-dom'
import useSite from '../../Hook/useSite'
import PageBanner from '../../Shared/PageBanner/PageBanner'
const pictures = { fashion: 'Fashion', agro: 'Agriculture', 'real-estate': 'Real estate' }

export default function Sector() {
  const { lang, c } = useSite()
  const { sector } = useParams()
  const text = c.business
  const item = text.sectors.find(s => s.slug === sector)
  if (!item) <Navigate to={`/${lang}/business`} replace />
  return (
    <PageBanner title={item.title} sub={item.short} picture={pictures[sector]}>
      <div className="quote">{item.body}</div>
      <div className="card my-4">{text.detailNote}</div>
      <Link to={`/${lang}/business`} className="btn-line">{c.common.backToBusiness}</Link>
    </PageBanner>
  )
}
