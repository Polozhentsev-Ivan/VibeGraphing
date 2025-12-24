import { Button } from '../../shared/ui'
import { Plus, Trash2, X, LayoutTemplate, Save, Download, Upload } from 'lucide-react'
import styles from './GraphToolbar.module.css'
import { useRef } from 'react'

interface GraphToolbarProps {
  onAddNode: () => void
  onClear: () => void
  onDeleteSelected?: () => void
  hasSelection?: boolean
  onLayout?: () => void
  onSave?: () => void
  onLoad?: (file: File) => void
  onExport?: () => void
}

export function GraphToolbar({ 
  onAddNode, 
  onClear, 
  onDeleteSelected, 
  hasSelection, 
  onLayout,
  onSave,
  onLoad,
  onExport
}: GraphToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleLoadClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && onLoad) {
      onLoad(file)
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className={styles.toolbar}>
      <input 
        type="file" 
        ref={fileInputRef} 
        style={{ display: 'none' }} 
        accept=".json" 
        onChange={handleFileChange}
      />

      <Button 
        onClick={onAddNode} 
        variant="primary" 
        size="sm"
        leftIcon={<Plus size={16} />}
      >
        Добавить узел
      </Button>
      
      {onLayout && (
        <Button 
          onClick={onLayout} 
          variant="secondary" 
          size="sm"
          leftIcon={<LayoutTemplate size={16} />}
        >
          Авто-раскладка
        </Button>
      )}

      {onSave && (
        <Button 
          onClick={onSave} 
          variant="outline" 
          size="sm"
          leftIcon={<Save size={16} />}
        >
          Сохранить
        </Button>
      )}

      {onLoad && (
        <Button 
          onClick={handleLoadClick} 
          variant="outline" 
          size="sm"
          leftIcon={<Upload size={16} />}
        >
          Загрузить
        </Button>
      )}

      {onExport && (
        <Button 
          onClick={onExport} 
          variant="outline" 
          size="sm"
          leftIcon={<Download size={16} />}
        >
          Экспорт
        </Button>
      )}

      {hasSelection && (
        <Button 
          onClick={onDeleteSelected} 
          variant="secondary" 
          size="sm"
          leftIcon={<X size={16} />}
        >
          Удалить выделенное
        </Button>
      )}

      <Button 
        onClick={onClear} 
        variant="outline" 
        size="sm"
        leftIcon={<Trash2 size={16} />}
      >
        Очистить всё
      </Button>
    </div>
  )
}

export default GraphToolbar
