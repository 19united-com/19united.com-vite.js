import useSite from '../../Hook/useSite'
import PageBanner from '../../Shared/PageBanner/PageBanner'
import Grid from '../../Shared/Grid/Grid'
import Card from '../../Shared/Card/Card'
export default function Activities() {
  const { c } = useSite()
  const text = c.activities
  const columns = [['ongoing', text.ongoingTitle], ['planned', text.plannedTitle], ['completed', text.completedTitle]]
  return (
    <PageBanner title={text.title} sub={text.lead} picture="Activities">
      <Grid cols="md:grid-cols-3">
        {columns.map(([status, heading]) => {
          const list = text.items.filter(item => item.status === status)
          return (
            <Card key={status} title={heading}>
              {list.length ? list.map(item => <p key={item.title} className="mt-3"><b className="block">{item.title}</b>{item.body}</p>) : c.common.placeholder}
            </Card>
          )
        })}
      </Grid>
    </PageBanner>
  )
}
