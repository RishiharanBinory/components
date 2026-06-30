import React from 'react';
import styles from './Input.module.css';
import { InputProps } from './Input.types';

export const Input: React.FC<InputProps> = ({ label, error, className, id, ...rest }) => {
  return (
    <div className={styles.wrapper}>
      {label && <label htmlFor={id} className={styles.label}>{label}</label>}
      <input
        id={id}
        className={`${styles.input} ${error ? styles.errorBorder : ''} ${className ?? ''}`}
        {...rest}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};