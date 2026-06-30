import React from 'react';
import { Footer } from './Footer';

export const FooterDemo = () => (
  <Footer
    companyName="MyApp Inc."
    links={[
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ]}
  />
);