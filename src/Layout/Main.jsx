import { Navigate, Outlet, ScrollRestoration, useParams,useLocation } from 'react-router-dom'


import NavigationBar from '../Shared/NavigationBar/NavigationBar'
import Footer from '../Shared/Footer/Footer'
const Main = () => {
  const { lang } = useParams()
  const { pathname } = useLocation();
  if (lang !== 'bn' && lang !== 'en') return <Navigate to="/bn" replace />
  return (
    <div className="wave min-h-screen">
      <NavigationBar />
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:pl-58">
        <div key={pathname} className="page-enter flex-1"><Outlet /></div>
        <Footer />
      </div>
      <ScrollRestoration />
    </div>
  )
}

export default Main
