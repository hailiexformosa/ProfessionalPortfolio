import Header from '../components/layout/Header'
import Hero from '../components/home/Hero'
import HomeNavigation from '../components/home/HomeNavigation'
import SelectedProjects from '../components/home/SelectedProjects'
import Footer from '../components/layout/Footer'
import './App.css'

function App() {
  return (
    <>
      <Header />

      <main id="main-content" className="main-content">
        <Hero />
        <HomeNavigation />
        <SelectedProjects />
      </main>

      <Footer />
    </>
  )
}

export default App
