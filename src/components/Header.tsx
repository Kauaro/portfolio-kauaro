import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navigation, profile } from '../data'

type Theme = 'dark' | 'light'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => {
    const initialTheme = document.documentElement.dataset.theme
    if (initialTheme === 'light' || initialTheme === 'dark') return initialTheme
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#06070a' : '#f4f7fb',
    )
  }, [theme])

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const desktopViewport = window.matchMedia('(min-width: 901px)')
    const closeOnDesktop = () => {
      if (desktopViewport.matches) setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    desktopViewport.addEventListener('change', closeOnDesktop)

    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      desktopViewport.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  return (
    <header className={`header ${scrolled || menuOpen ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a className="brand" href="#inicio">
          <span className="brand__text">
            {profile.name}
            <small>{profile.role}</small>
          </span>
        </a>

        <div className="header__right">
          <nav
            className={`nav ${menuOpen ? 'nav--open' : ''}`}
            id="main-navigation"
            aria-label="Navegação principal"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a
              className="button button--small nav__cta"
              href="#contato"
              onClick={() => setMenuOpen(false)}
            >
              Solicitar orçamento
              <ArrowUpRight size={15} />
            </a>
          </nav>

          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            title={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            onClick={() => setTheme((currentTheme) => (
              currentTheme === 'dark' ? 'light' : 'dark'
            ))}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}
