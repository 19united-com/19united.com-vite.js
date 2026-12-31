import art from '../../assets/art.json'

export default function PageBanner({ title, sub, picture, svg, children }) {
  return (
    <>
      <section className="grid items-center gap-6 px-4 py-8 lg:min-h-96 lg:grid-cols-[1.1fr_1fr] lg:px-10">
        <div>
          <h1 className="text-3xl font-bold leading-tight lg:text-5xl">{title}</h1>
          <p className="mt-3 text-[#b9b3e6]">{sub}</p>
        </div>
        <div className="mx-auto w-full max-w-md lg:max-w-none" dangerouslySetInnerHTML={{ __html: svg ?? art[picture] }} />
      </section>
      <main className="px-4 pb-12 lg:px-10">{children}</main>
    </>
  )
}
