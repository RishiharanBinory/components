import React from 'react';
import { Navbar } from './Navbar';

export const NavbarDemo = () => (
  <Navbar
    logo="MyApp"
    links={[
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ]}
  />
);