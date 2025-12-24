import type { BaseNode, BaseEdge } from '@shared/types';
import styles from './PropertiesPanel.module.css';
import { Button } from '../../../shared/ui';
import { Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../../shared/utils/cn';

interface PropertiesPanelProps {
  selectedNode?: BaseNode;
  selectedEdge?: BaseEdge;
  onUpdateNode: (id: string, updates: Partial<BaseNode>) => void;
  onUpdateEdge: (id: string, updates: Partial<BaseEdge>) => void;
  onDeleteEdge?: (id: string) => void;
}

export default function PropertiesPanel({ 
  selectedNode, 
  selectedEdge, 
  onUpdateNode,
  onUpdateEdge,
  onDeleteEdge
}: PropertiesPanelProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  return (
    <aside className={cn(styles.panel, isCollapsed && styles.collapsed)}>
      <button 
        className={styles.toggleButton}
        onClick={() => setIsCollapsed(!isCollapsed)}
        title={isCollapsed ? "Развернуть" : "Свернуть"}
      >
        {isCollapsed ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      <div className={styles.panelContent}>
        {!selectedNode && !selectedEdge ? (
          <div className={styles.empty}>Выберите элемент для редактирования</div>
        ) : (
          <>
            <h3>Свойства</h3>
            
            {selectedNode && (
              <NodeEditor node={selectedNode} onUpdate={onUpdateNode} />
            )}
            
            {selectedEdge && (
              <EdgeEditor edge={selectedEdge} onUpdate={onUpdateEdge} onDelete={onDeleteEdge} />
            )}
          </>
        )}
      </div>
    </aside>
  );
}

function NodeEditor({ node, onUpdate }: { node: BaseNode, onUpdate: any }) {
  
  const handleChange = (field: string, value: any, isStyle = false) => {
    if (isStyle) {
      onUpdate(node.id, {
        style: {
          ...node.style,
          [field]: value
        }
      });
    } else {
      onUpdate(node.id, { [field]: value });
    }
  };

  return (
    <div className={styles.form}>
      <div className={styles.group}>
        <label>Текст (Label)</label>
        <input 
          type="text" 
          value={node.label} 
          onChange={(e) => handleChange('label', e.target.value)} 
        />
      </div>

      <div className={styles.group}>
        <label>Цвет фона</label>
        <input 
          type="color" 
          value={node.style?.backgroundColor || '#ffffff'} 
          onChange={(e) => handleChange('backgroundColor', e.target.value, true)} 
        />
      </div>

      <div className={styles.group}>
        <label>Цвет границы</label>
        <input 
          type="color" 
          value={node.style?.borderColor || '#777777'} 
          onChange={(e) => handleChange('borderColor', e.target.value, true)} 
        />
      </div>

       <div className={styles.group}>
        <label>Цвет текста</label>
        <input 
          type="color" 
          value={node.style?.color || '#000000'} 
          onChange={(e) => handleChange('color', e.target.value, true)} 
        />
      </div>

      <div className={styles.group}>
        <label>Форма</label>
        <select 
          value={node.style?.shape || 'rectangle'} 
          onChange={(e) => handleChange('shape', e.target.value, true)}
        >
          <option value="rectangle">Прямоугольник</option>
          <option value="circle">Круг</option>
          <option value="diamond">Ромб</option>
          <option value="round-rectangle">Скругленный</option>
          <option value="triangle">Треугольник</option>
          <option value="cylinder">Цилиндр</option>
        </select>
      </div>

       <div className={styles.row}>
         <div className={styles.group}>
          <label>Ширина</label>
          <input 
            type="number" 
            value={node.style?.width || ''} 
            placeholder="Auto"
            onChange={(e) => handleChange('width', Number(e.target.value), true)} 
          />
        </div>
        <div className={styles.group}>
          <label>Высота</label>
          <input 
            type="number" 
            value={node.style?.height || ''} 
            placeholder="Auto"
            onChange={(e) => handleChange('height', Number(e.target.value), true)} 
          />
        </div>
      </div>
    </div>
  );
}

function EdgeEditor({ edge, onUpdate, onDelete }: { edge: BaseEdge, onUpdate: any, onDelete?: any }) {
  const handleChange = (field: string, value: any, isStyle = false) => {
    if (isStyle) {
      onUpdate(edge.id, {
        style: {
          ...edge.style,
          [field]: value
        }
      });
    } else {
      onUpdate(edge.id, { [field]: value });
    }
  };

  return (
    <div className={styles.form}>
       <div className={styles.group}>
        <label>Подпись</label>
        <input 
          type="text" 
          value={edge.label || ''} 
          onChange={(e) => handleChange('label', e.target.value)} 
        />
      </div>

      <div className={styles.group}>
        <label>Тип линии</label>
        <select 
          value={edge.style?.type || 'default'} 
          onChange={(e) => handleChange('type', e.target.value, true)}
        >
          <option value="default">Bezier (Default)</option>
          <option value="straight">Прямая</option>
          <option value="step">Ступенчатая</option>
          <option value="smoothstep">Плавная ступень</option>
        </select>
      </div>

      <div className={styles.group}>
        <label>Цвет линии</label>
        <input 
          type="color" 
          value={edge.style?.stroke || '#b1b1b7'} 
          onChange={(e) => handleChange('stroke', e.target.value, true)} 
        />
      </div>

      <div className={styles.group}>
        <label>Анимация</label>
        <input 
          type="checkbox" 
          checked={edge.style?.animated || false} 
          onChange={(e) => handleChange('animated', e.target.checked, true)} 
        />
      </div>
       <div className={styles.group}>
        <label>Пунктир</label>
        <input 
          type="text" 
          placeholder="5,5"
          value={edge.style?.strokeDasharray || ''} 
          onChange={(e) => handleChange('strokeDasharray', e.target.value, true)} 
        />
      </div>

      {onDelete && (
        <div className={styles.group} style={{ marginTop: 20 }}>
          <Button 
            onClick={() => onDelete(edge.id)}
            variant="outline"
            size="sm"
            leftIcon={<Trash2 size={16} />}
            style={{ color: 'red', borderColor: 'red' }}
          >
            Удалить связь
          </Button>
        </div>
      )}
    </div>
  );
}
