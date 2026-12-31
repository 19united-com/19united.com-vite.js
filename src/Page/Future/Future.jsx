import useSite from '../../Hook/useSite'
import PageBanner from '../../Shared/PageBanner/PageBanner'
import Grid from '../../Shared/Grid/Grid'
import Card from '../../Shared/Card/Card'
export default function Future() {
  const { c } = useSite()
  const text = c.future
  return <PageBanner title={text.title} sub={text.lead} picture="Vision"><Grid>{text.items.map(item => <Card key={item} title={item} />)}</Grid></PageBanner>
}
