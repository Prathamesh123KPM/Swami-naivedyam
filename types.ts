
// Import React to use React.ReactNode type.
import React from 'react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  tags: string[];
}

export interface PhilosophyCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface OperationalBenefit {
  title: string;
  description: string;
}