import React from 'react';
import styles from './Navbar.module.css';
import { NavbarProps } from './Navbar.types';

export const Navbar: React.FC<NavbarProps> = ({ logo, links }) => {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>{logo}</div>
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className={styles.link}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};