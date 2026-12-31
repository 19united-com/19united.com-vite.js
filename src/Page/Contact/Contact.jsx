import useSite from '../../Hook/useSite'
import PageBanner from '../../Shared/PageBanner/PageBanner'
import Grid from '../../Shared/Grid/Grid'
import Card from '../../Shared/Card/Card'
export default function Contact() {
  const { c } = useSite()
  const text = c.contact
  const input = 'mt-1 block w-full rounded-lg border border-white/20 px-3 py-2'
  return (
    <PageBanner title={text.title} sub={text.lead} picture="Contact">
      <Grid>
        <div className="grid gap-4">
          <Card title={text.emailLabel}><a href={`mailto:${text.email}`}>{text.email}</a></Card>
          <Card title={text.addressLabel}>{text.address}</Card>
          <Card title={text.phoneLabel}>{text.phone}</Card>
          <Card title={text.socialLabel}>{text.social}</Card>
        </div>
        <Card title={text.formTitle}>
          <label className="mt-2 block">{text.formName}<input className={input} /></label>
          <label className="mt-2 block">{text.formEmail}<input type="email" className={input} /></label>
          <label className="mt-2 block">{text.formMessage}<textarea rows={4} className={input} /></label>
          <button type="button" disabled className="btn mt-4 opacity-70">{text.formSubmit}</button>
          <p>{text.formNote}</p>
        </Card>
      </Grid>
    </PageBanner>
  )
}
