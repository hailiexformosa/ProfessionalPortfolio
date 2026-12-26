import Header from '../components/layout/Header'
import Hero from '../components/home/Hero'
import './App.css'

function App() {
  return (
    <>
      <Header />

      <main id="main-content" className="main-content">
        <Hero />
      </main>
    </>
  )
}

export default App
