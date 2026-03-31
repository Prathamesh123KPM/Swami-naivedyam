
import React from 'react';
import { Leaf, Award, ShieldCheck, Zap, Coffee, GlassWater, Droplets, Utensils, Users, Building, TrendingUp } from 'lucide-react';
import { MenuItem, PhilosophyCard, OperationalBenefit } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Ghee Roast Dosa',
    description: 'Golden-crisp crepe prepared with pure A2 ghee, served with traditional coconut and ginger chutneys.',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=800',
    tags: ['Signature', 'Classic']
  },
  {
    id: '2',
    name: 'Ragi Idli',
    description: 'Wellness-focused finger millet steamed cakes, rich in calcium and traditional flavor.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800',
    tags: ['Healthy', 'Wellness']
  },
  {
    id: '3',
    name: 'Beetroot Idli',
    description: 'Natural beetroot extract infused steamed cakes, offering a vibrant and antioxidant-rich breakfast.',
    image: 'https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Receipes/beetroot_idli.webp',
    tags: ['Innovative', 'Wellness']
  },
  {
    id: '4',
    name: 'Palak Patta Chaat',
    description: 'Crispy spinach leaves topped with temple-style chutneys, yogurt, and authentic spice blends.',
    image: 'https://jheel.com.au/wp-content/uploads/2025/04/Untitled-710-x-562-px.jpg',
    tags: ['Appetizer', 'Heritage']
  },
  {
    id: '5',
    name: 'Multigrain Dosa',
    description: 'A thoughtful blend of seven traditional grains, stone-ground for the perfect nutritious crunch.',
    image: 'https://images.unsplash.com/photo-1630409351241-e90e7f5e434d?auto=format&fit=crop&q=80&w=800',
    tags: ['Wellness', 'Vegan']
  }
];

export const PHILOSOPHY_CARDS: PhilosophyCard[] = [
  {
    title: 'Pure Ingredients',
    description: 'Sourcing only premium-grade raw materials, ensuring every bite is satvik and wholesome.',
    icon: <Leaf className="w-8 h-8 text-gold" />
  },
  {
    title: 'Authentic Methods',
    description: 'Slow-fermented batters and stone-ground spices following traditional temple-kitchen disciplines.',
    icon: <Utensils className="w-8 h-8 text-gold" />
  },
  {
    title: 'Thoughtful Innovation',
    description: 'Infusing modern nutritional science with ancient wisdom for a balanced dining experience.',
    icon: <Zap className="w-8 h-8 text-gold" />
  }
];

export const OPERATIONAL_BENEFITS: OperationalBenefit[] = [
  { title: 'Consistency', description: 'Centralized production ensures uniform taste across every outlet.' },
  { title: 'SOP-Driven', description: 'Rigid standard operating procedures for zero-error service.' },
  { title: 'Chef-Independent', description: 'Process-driven model minimizes dependency on specialized manpower.' },
  { title: 'Cost Optimized', description: 'Waste reduction through precision inventory and centralized supply.' }
];

export const BEVERAGES = [
  { name: 'Filter Coffee', icon: <Coffee className="w-6 h-6" />, desc: 'Authentic decoction served in traditional brass.' },
  { name: 'Buttermilk', icon: <GlassWater className="w-6 h-6" />, desc: 'Chilled spiced buttermilk infused with curry leaves.' },
  { name: 'Panakam', icon: <Droplets className="w-6 h-6" />, desc: 'Traditional jaggery and dry ginger cooler.' }
];
