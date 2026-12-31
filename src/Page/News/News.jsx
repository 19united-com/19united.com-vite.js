import useSite from '../../Hook/useSite'
import PageBanner from '../../Shared/PageBanner/PageBanner'
import Card from '../../Shared/Card/Card'
export default function News() {
  const { c } = useSite()
  const text = c.news
  return (
    <PageBanner title={text.title} sub={text.lead} picture="News">
      {text.items.length ? text.items.map(item => <Card key={item.title} title={item.title} />) : <div className="quote">{text.empty}</div>}
    </PageBanner>
  )
}
