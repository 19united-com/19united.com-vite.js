import { createBrowserRouter, Navigate } from 'react-router-dom'
import Main from '../Layout/Main'
import ErrorPage from '../Shared/ErrorPage/ErrorPage'
import Home from '../Page/Home/Home'
import About from '../Page/About/About'
import Vision from '../Page/Vision/Vision'
import Business from '../Page/Business/Business'
import Sector from '../Page/Business/Sector'
import Members from '../Page/Members/Members'
import Activities from '../Page/Activities/Activities'
import News from '../Page/News/News'
import Future from '../Page/Future/Future'
import Policies from '../Page/Policies/Policies'
import Contact from '../Page/Contact/Contact'

const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/bn" replace /> },
  {
    path: '/:lang',
    element: <Main />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'vision', element: <Vision /> },
      { path: 'business', element: <Business /> },
      { path: 'business/:sector', element: <Sector /> },
      { path: 'members', element: <Members /> },
      { path: 'activities', element: <Activities /> },
      { path: 'news', element: <News /> },
      { path: 'future', element: <Future /> },
      { path: 'policies', element: <Policies /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
  { path: '*', element: <ErrorPage /> },
])

export default router
