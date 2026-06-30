import React from 'react';
import * as Lucide from 'lucide-react';

interface IconProps extends React.ComponentPropsWithoutRef<'svg'> {
  name: string;
  className?: string;
  size?: number | string;
}

export const Icon: React.FC<IconProps> = ({ name, className = '', size, ...props }) => {
  // Safe mapping of our custom identifiers to standard Lucide icons
  const mapping: { [key: string]: keyof typeof Lucide } = {
    'HearingAid': 'Ear',
    'Ear': 'Ear',
    'Droplet': 'Droplet',
    'Activity': 'Activity',
    'Syringe': 'Syringe',
    'Eye': 'Eye',
    'Wind': 'Wind',
    'Zap': 'Zap',
    'ShieldAlert': 'Shield',
    'Shield': 'Shield',
    'Snowflake': 'Snowflake',
    'Volume2': 'Volume2',
    'Baby': 'Baby',
    'Sparkles': 'Sparkles',
    'Scissors': 'Scissors',
    'HeartPulse': 'HeartPulse',
    'Phone': 'Phone',
    'Mail': 'Mail',
    'MapPin': 'MapPin',
    'Clock': 'Clock',
    'Star': 'Star',
    'ArrowRight': 'ArrowRight',
    'Check': 'Check',
    'ChevronDown': 'ChevronDown',
    'ChevronUp': 'ChevronUp',
    'User': 'User',
    'Stethoscope': 'Stethoscope',
    'Search': 'Search',
    'ShieldCheck': 'ShieldCheck',
    'Award': 'Award',
    'Heart': 'Heart',
    'HelpCircle': 'HelpCircle',
    'Calendar': 'Calendar',
    'MessageSquare': 'MessageSquare',
    'AlertTriangle': 'AlertTriangle',
    'Plus': 'Plus',
    'Menu': 'Menu',
    'X': 'X'
  };

  const lucideName = mapping[name] || 'HelpCircle';
  const LucideIcon = (Lucide[lucideName] as React.ComponentType<{ className?: string; size?: number | string }>) || Lucide.HelpCircle;

  return <LucideIcon className={className} size={size} {...props} />;
};
