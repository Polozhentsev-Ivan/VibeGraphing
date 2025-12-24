import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../shared/ui'
import { Plus, BarChart3, Settings, Sun, Moon } from 'lucide-react'
import { useUIStore } from '../state'
import styles from './BaseLayout.module.css'

interface BaseLayoutProps {
  children: ReactNode
}

function BaseLayout({ children }: BaseLayoutProps) {
  const { theme, setTheme, setShowSettings } = useUIStore()

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const openSettings = () => {
    setShowSettings(true)
  }

  return (
    <div className={styles.baseLayout} data-theme={theme}>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoText}>Vibe graphing</span>
          </Link>
          
          <div className={styles.navLinks}>
            <Link to="/create-graph" className={styles.navLink}>
              <Plus size={16} />
              <span>Создание</span>
            </Link>
            <Link to="/analyze-graph" className={styles.navLink}>
              <BarChart3 size={16} />
              <span>Анализ</span>
            </Link>
            
            <div className={styles.themeToggle}>
              <Button variant="ghost" size="sm" onClick={toggleTheme}>
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              </Button>
            </div>
            
            <Button variant="ghost" size="sm" onClick={openSettings}>
              <Settings size={16} />
            </Button>
          </div>
        </nav>
      </header>
      
      <main className={styles.main}>
        {children}
      </main>
    </div>
  )
}

export default BaseLayout