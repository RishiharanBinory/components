import React from 'react';
import { Card } from './Card';
import { Button } from '../Button';

export const CardDemo = () => (
  <Card title="Plan Details" elevated footer={<Button size="sm">Upgrade</Button>}>
    <p>You're currently on the free plan.</p>
  </Card>
);