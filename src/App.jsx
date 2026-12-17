import { Route, Routes } from 'react-router-dom'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Contact from './pages/Contact'
import Experience from './pages/Experience'
import Home from './pages/Home'
import Projects from './pages/Projects'

function NotFound() {
  return (
    <main className="mx-auto flex min-h-[65vh] w-[min(1160px,calc(100%-40px))] flex-col justify-center py-20 sm:w-[min(1160px,calc(100%-64px))]" id="main">
      <p className="font-mono text-[10px] tracking-widest text-muted">404 / PAGE NOT FOUND</p>
      <h1 className="mt-5 font-display text-5xl font-medium tracking-[-0.07em]">This page wandered off.</h1>
      <a className="mt-7 w-fit bg-ink px-5 py-3 text-xs font-semibold text-white" href="/">Back to home</a>
    </main>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <div className="min-h-screen">
      <a className="fixed top-3 left-3 z-50 -translate-y-20 bg-lime px-4 py-3 text-sm focus:translate-y-0" href="#main">
        Skip to content
      </a>
      <Header />
      <ScrollToTop />
      <Routes>
        <Route element={<Home />} path="/" />
        <Route element={<Projects />} path="/projects" />
        <Route element={<Experience />} path="/experience" />
        <Route element={<Contact />} path="/contact" />
        <Route element={<NotFound />} path="*" />
      </Routes>
      <Footer />
    </div>
  )
}
