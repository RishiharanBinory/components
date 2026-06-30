import React from 'react';
import { Button } from './Button';

export const ButtonDemo = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="outline" size="lg">Outline Large</Button>
    <Button isLoading>Submitting</Button>
  </div>
);