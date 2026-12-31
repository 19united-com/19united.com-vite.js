import useSite from '../../Hook/useSite'
import PageBanner from '../../Shared/PageBanner/PageBanner'
import Grid from '../../Shared/Grid/Grid'
import Card from '../../Shared/Card/Card'
export default function Policies() {
  const { c } = useSite()
  const text = c.policies
  return <PageBanner title={text.title} sub={text.lead} picture="News"><Grid>{text.items.map(item => <Card key={item.title} title={item.title}>{item.status}</Card>)}</Grid></PageBanner>
}
