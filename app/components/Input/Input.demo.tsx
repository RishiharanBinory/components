'use client';
import React, { useState } from 'react';
import { Input } from './Input';

export const InputDemo = () => {
  const [value, setValue] = useState('');
  return (
    <Input
      label="Email"
      placeholder="you@example.com"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      error={value.length > 0 && !value.includes('@') ? 'Invalid email' : undefined}
    />
  );
};