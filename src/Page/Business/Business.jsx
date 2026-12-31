import useSite from '../../Hook/useSite'
import PageBanner from '../../Shared/PageBanner/PageBanner'
import SectorCards from '../../Shared/SectorCards/SectorCards'
export default function Business() {
  const { lang, c } = useSite()
  const text = c.business
  return <PageBanner title={text.title} sub={text.lead} picture="Our business"><SectorCards lang={lang} c={c} /></PageBanner>
}
