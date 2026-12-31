import useSite from '../../Hook/useSite'
import PageBanner from '../../Shared/PageBanner/PageBanner'
import SectionTitle from '../../Shared/SectionTitle/SectionTitle'
import Grid from '../../Shared/Grid/Grid'
import Card from '../../Shared/Card/Card'
export default function About() {
  const { c } = useSite()
  const text = c.about
  return (
    <PageBanner title={text.title} sub={text.lead} picture="About us">
      <Grid>
        <Card title={text.purposeTitle}>{text.purpose}</Card>
        <Card title={text.historyTitle}>{text.history}</Card>
      </Grid>
      <SectionTitle>{text.idealsTitle}</SectionTitle>
      <Grid cols="md:grid-cols-4">{text.ideals.map(item => <Card key={item} title={item} />)}</Grid>
    </PageBanner>
  )
}
