import { Link } from 'react-router-dom'
import useSite from '../../Hook/useSite'

const links = ['about', 'vision', 'business', 'members', 'activities', 'news', 'contact', 'future', 'policies']

const Footer = () => {
  const { lang, c } = useSite()
  const name = lang === 'bn' ? c.meta.siteName : c.meta.siteNameEn
  return (
    <footer className="border-t border-white/10 bg-white/4 px-4 py-8 text-sm lg:px-10">
      <b>{name}</b>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-[#b9b3e6]">
        {links.map(slug => <Link key={slug} to={`/${lang}/${slug}`}>{c.nav[slug]}</Link>)}
      </p>
      <p className="mt-3 text-[#b9b3e6]">© {new Date().getFullYear()} {name}. {c.footer.rights}</p>
    </footer>
  )
}

export default Footer
