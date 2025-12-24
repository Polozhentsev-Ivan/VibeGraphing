import { memo } from 'react';
import { Handle, Position, NodeResizer } from 'reactflow';
import type { NodeProps } from 'reactflow';
import styles from './ShapeNode.module.css';

const ShapeNode = ({ data, selected }: NodeProps) => {
  const shape = data.shape || 'rectangle';
  const style = data.style || {};
  const nodeStyle = {
    ...style,
    backgroundColor: style?.backgroundColor || '#fff',
    borderColor: style?.borderColor || '#777',
    borderWidth: style?.borderWidth || 1,
    color: style?.color || '#000',
    fontSize: style?.fontSize || 12,
  };

  return (
    <>
      <NodeResizer 
        isVisible={selected} 
        minWidth={40} 
        minHeight={40} 
      />
      
      <Handle type="target" position={Position.Top} id="t" className={styles.handleTarget} />
      <Handle type="target" position={Position.Left} id="l" className={styles.handleTarget} />
      <Handle type="target" position={Position.Right} id="r" className={styles.handleTarget} />
      <Handle type="target" position={Position.Bottom} id="b" className={styles.handleTarget} />

      <Handle type="source" position={Position.Top} id="t" className={styles.handleSource} />
      <Handle type="source" position={Position.Left} id="l" className={styles.handleSource} />
      <Handle type="source" position={Position.Right} id="r" className={styles.handleSource} />
      <Handle type="source" position={Position.Bottom} id="b" className={styles.handleSource} />

      <div 
        className={`${styles.shapeNode} ${styles[shape]}`}
        style={nodeStyle}
      >
        <div className={styles.content}>
          {data.label}
        </div>
      </div>
    </>
  );
};

export default memo(ShapeNode);
