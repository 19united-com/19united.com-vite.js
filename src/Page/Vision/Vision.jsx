import useSite from '../../Hook/useSite'
import PageBanner from '../../Shared/PageBanner/PageBanner'
import SectionTitle from '../../Shared/SectionTitle/SectionTitle'
import Grid from '../../Shared/Grid/Grid'
import Card from '../../Shared/Card/Card'
export default function Vision() {
  const { c } = useSite()
  const text = c.vision
  return (
    <PageBanner title={text.title} sub={text.lead} picture="Vision">
      <SectionTitle>{text.visionTitle}</SectionTitle>
      <div className="quote"><p>{text.visionBody}</p><p>{text.visionNote}</p></div>
      <SectionTitle>{text.missionTitle}</SectionTitle>
      <p>{text.missionIntro}</p>
      <SectionTitle>{text.objectivesTitle}</SectionTitle>
      <Grid>{text.objectives.map(item => <Card key={item} title={item} />)}</Grid>
      <SectionTitle>{text.philosophyTitle}</SectionTitle>
      <Card title={text.philosophyQuote}>{text.philosophyBody}</Card>
    </PageBanner>
  )
}
