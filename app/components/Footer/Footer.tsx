import React from 'react';
import styles from './Footer.module.css';
import { FooterProps } from './Footer.types';

export const Footer: React.FC<FooterProps> = ({ companyName, links = [] }) => {
  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} {companyName}. All rights reserved.</span>
      <div className={styles.links}>
        {links.map((link) => (
          <a key={link.href} href={link.href} className={styles.link}>{link.label}</a>
        ))}
      </div>
    </footer>
  );
};