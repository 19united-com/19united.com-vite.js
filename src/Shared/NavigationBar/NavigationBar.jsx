import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import useSite from '../../Hook/useSite'

const links = ['', 'about', 'vision', 'business', 'members', 'activities', 'news', 'contact']

const NavigationBar = () => {
  const { lang, c } = useSite()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const otherPath = pathname.replace(/^\/(bn|en)/, lang === 'bn' ? '/en' : '/bn')

  useEffect(() => setOpen(false), [pathname])
  // মেনু খোলা থাকলে পেছনের পেজ scroll হবে না
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border m-2.5  border-white/15 bg-[#0d0b18] lg:fixed lg:top-3.5 lg:left-3.5 lg:w-54 rounded-[22px] lg:border lg:py-6">
      <div className="flex h-16 items-center justify-between px-4 lg:h-auto">
        <Link to={`/${lang}`}><img src="/logo.png" alt="19 United" className="w-36 lg:w-44" /></Link>
        <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}
          className="flex size-11 items-center justify-center rounded-xl border border-white/20 text-xl lg:hidden">
          {open ? '✕' : '☰'}
        </button>
      </div>
      <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full h-[calc(100dvh-4rem)]  flex-col gap-1 overflow-y-auto bg-[#0d0b18] p-4 lg:static lg:mt-6 lg:flex lg:h-auto lg:overflow-visible lg:bg-transparent lg:px-3.5 lg:py-0`}>
        {links.map(slug => (
          <NavLink key={slug} to={`/${lang}${slug && `/${slug}`}`} end={!slug}
            className={({ isActive }) => `rounded-[10px] border-l-[3px] px-3.5 py-3 lg:py-2.5 lg:text-sm ${isActive ? 'border-[#844dff] bg-linear-to-r from-[#844dff88] to-[#ff2ed122] font-bold' : 'border-transparent'}`}>
            {c.nav[slug || 'home']}
          </NavLink>
        ))}
        <Link to={otherPath} className="mt-2 rounded-[10px] border border-white/20 px-3.5 py-3 text-center lg:py-2 lg:text-sm">
          {lang === 'bn' ? c.lang.en : c.lang.bn}
        </Link>
      </nav>
    </header>
  )
}

export default NavigationBar
