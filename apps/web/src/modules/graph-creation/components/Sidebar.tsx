import React, { useState } from 'react';
import styles from './Sidebar.module.css';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../../shared/utils/cn';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const onDragStart = (event: React.DragEvent, nodeType: string, shape: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/reactflow-shape', shape);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className={cn(styles.sidebar, isCollapsed && styles.collapsed)}>
      <button 
        className={styles.toggleButton}
        onClick={() => setIsCollapsed(!isCollapsed)}
        title={isCollapsed ? "Развернуть" : "Свернуть"}
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      <div className={styles.sidebarContent}>
        <div className={styles.description}>Перетащите элементы:</div>
        
        <div className={styles.section}>
          <h4>Базовые</h4>
          <div className={styles.grid}>
            <div className={styles.dndNode} onDragStart={(event) => onDragStart(event, 'shape', 'rectangle')} draggable>
              <div className={styles.previewRect}></div>
              <span>Прямоугольник</span>
            </div>
            <div className={styles.dndNode} onDragStart={(event) => onDragStart(event, 'shape', 'circle')} draggable>
              <div className={styles.previewCircle}></div>
              <span>Круг</span>
            </div>
            <div className={styles.dndNode} onDragStart={(event) => onDragStart(event, 'shape', 'diamond')} draggable>
              <div className={styles.previewDiamond}></div>
              <span>Ромб</span>
            </div>
            <div className={styles.dndNode} onDragStart={(event) => onDragStart(event, 'shape', 'round-rectangle')} draggable>
               <div className={styles.previewRoundRect}></div>
               <span>Скругленный</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
