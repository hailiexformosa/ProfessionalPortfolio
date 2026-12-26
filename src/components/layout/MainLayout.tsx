import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import PageLoader from '../common/PageLoader'

function MainLayout() {
  return (
    <>
      <Header />

      <main id="main-content" className="main-content">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </>
  )
}

export default MainLayout
