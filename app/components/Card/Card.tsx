import React from 'react';
import styles from './Card.module.css';
import { CardProps } from './Card.types';

export const Card: React.FC<CardProps> = ({ title, children, footer, elevated = false }) => {
  return (
    <div className={`${styles.card} ${elevated ? styles.elevated : ''}`}>
      {title && <div className={styles.header}>{title}</div>}
      <div className={styles.body}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
};