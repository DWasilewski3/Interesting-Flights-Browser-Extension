import React from 'react';
import { useAppStore } from '../store';
import { Category } from '@/shared/types';
import { CATEGORY_COLORS } from '@/shared/constants';

const TABS: { key: Category | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: Category.Emergency, label: 'SOS' },
  { key: Category.Military, label: 'Mil' },
  { key: Category.VIP, label: 'VIP' },
  { key: Category.Rare, label: 'Rare' },
  { key: Category.Historic, label: 'Historic' },
  { key: Category.Orbit, label: 'Orbit' },
  { key: Category.WeirdRoute, label: 'Routes' },
];

export const CategoryTabs: React.FC = () => {
  const { activeCategory, setActiveCategory, flights } = useAppStore();

  const counts = React.useMemo(() => {
    const map: Record<string, number> = { all: flights.length };
    for (const flight of flights) {
      for (const cat of flight.categories) {
        map[cat] = (map[cat] || 0) + 1;
      }
    }
    return map;
  }, [flights]);

  return (
    <div className="if-flex if-overflow-x-auto if-px-2 if-py-1.5 if-gap-0.5 if-border-b if-border-panel-border if-bg-panel-bg">
      {TABS.map(({ key, label }) => {
        const isActive = activeCategory === key;
        const color = key === 'all' ? '#e6edf3' : CATEGORY_COLORS[key];
        const count = counts[key] || 0;

        return (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={`if-flex if-items-center if-gap-1 if-px-2 if-py-1 if-rounded if-text-[11px] if-font-medium if-whitespace-nowrap if-transition-all ${
              isActive
                ? 'if-bg-panel-surface if-shadow-sm'
                : 'hover:if-bg-panel-surface/50'
            }`}
            style={{ color: isActive ? color : '#8b949e' }}
          >
            {label}
            {count > 0 && (
              <span
                className="if-text-[9px] if-px-1 if-rounded if-min-w-[14px] if-text-center"
                style={{
                  backgroundColor: isActive ? `${color}20` : 'transparent',
                }}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
