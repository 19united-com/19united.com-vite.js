import useSite from '../../Hook/useSite'
import PageBanner from '../../Shared/PageBanner/PageBanner'
import Grid from '../../Shared/Grid/Grid'
import members from '../../assets/members.json'

export default function Members() {
  const { c } = useSite()
  const text = c.members
  return (
    <PageBanner title={text.title} sub={text.lead} picture="Our members">
      <Grid cols="sm:grid-cols-2 xl:grid-cols-4">
        {members.map(m => (
          <div key={m.name} className="card flex items-center gap-3 !p-3">
            {m.photo
              ? <img src={m.photo} alt={m.name} className="size-14 rounded-full" />
              : <b className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#2a2358]">{m.name[0]}</b>}
            <div className="text-sm"><h3 className="font-semibold">{m.name}</h3><p>{m.job}</p></div>
          </div>
        ))}
      </Grid>
    </PageBanner>
  )
}
