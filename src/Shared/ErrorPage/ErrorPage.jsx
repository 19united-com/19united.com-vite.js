import { Link } from 'react-router-dom'

const ErrorPage = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
    <h1 className="text-5xl font-bold">404</h1>
    <p>পেজটি পাওয়া যায়নি / Page not found</p>
    <Link to="/bn" className="btn">হোম / Home</Link>
  </div>
)

export default ErrorPage
