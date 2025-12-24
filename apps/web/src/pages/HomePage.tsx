import { Link } from 'react-router-dom'
import { Button } from '../shared/ui'
import { Plus, BarChart3 } from 'lucide-react'
import styles from './HomePage.module.css'

function HomePage() {
  return (
    <div className={styles.homePage}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Vibe graphing
          </h1>
          
          <p className={styles.subtitle}>
            Создавайте и анализируйте графы с помощью ИИ-ассистента
          </p>
          
          <div className={styles.actions}>
            <Link to="/create-graph">
              <Button 
                variant="primary" 
                size="lg"
                leftIcon={<Plus size={20} />}
              >
                Создание графа
              </Button>
            </Link>
            
            <Link to="/analyze-graph">
              <Button 
                variant="secondary" 
                size="lg"
                leftIcon={<BarChart3 size={20} />}
              >
                Анализ существующего графа
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage