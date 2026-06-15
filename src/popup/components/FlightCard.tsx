import React from 'react';
import type { ScoredFlight } from '@/shared/types';
import { CATEGORY_COLORS } from '@/shared/constants';
import { getTopCategory } from '@/scoring/scoreEngine';
import { useAppStore } from '../store';

interface FlightCardProps {
  flight: ScoredFlight;
}

export const FlightCard: React.FC<FlightCardProps> = ({ flight }) => {
  const { selectFlight, settings } = useAppStore();
  const topCategory = getTopCategory(flight.categories);
  const categoryColor = CATEGORY_COLORS[topCategory] || CATEGORY_COLORS.Interesting;

  const scoreColor = flight.score >= 200
    ? '#f85149'
    : flight.score >= 100
      ? '#d29922'
      : flight.score >= 50
        ? '#58a6ff'
        : '#8b949e';

  if (settings.compactMode) {
    return (
      <button
        onClick={() => selectFlight(flight.id)}
        className="if-w-full if-text-left if-px-2.5 if-py-1.5 if-rounded if-border if-border-panel-border hover:if-border-panel-muted hover:if-bg-panel-surface if-transition-all if-group"
      >
        <div className="if-flex if-items-center if-justify-between">
          <div className="if-flex if-items-center if-gap-2 if-min-w-0">
            <div className="if-w-1.5 if-h-1.5 if-rounded-full if-flex-shrink-0" style={{ backgroundColor: categoryColor }} />
            <span className="if-text-xs if-font-mono if-text-panel-text if-truncate">
              {flight.callsign}
            </span>
            {flight.aircraftType && (
              <span className="if-text-[10px] if-text-panel-muted if-flex-shrink-0">{flight.aircraftType}</span>
            )}
          </div>
          <span className="if-text-[10px] if-font-bold if-flex-shrink-0 if-ml-2" style={{ color: scoreColor }}>
            {flight.score}
          </span>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={() => selectFlight(flight.id)}
      className="if-w-full if-text-left if-p-2.5 if-rounded-lg if-border if-border-panel-border hover:if-border-panel-muted hover:if-bg-panel-surface if-transition-all if-group"
    >
      {/* Top line: callsign + score */}
      <div className="if-flex if-items-start if-justify-between if-mb-1">
        <div className="if-min-w-0">
          <div className="if-flex if-items-center if-gap-1.5">
            <div className="if-w-2 if-h-2 if-rounded-full if-flex-shrink-0" style={{ backgroundColor: categoryColor }} />
            <span className="if-text-xs if-font-bold if-font-mono if-text-panel-text">
              {flight.callsign}
            </span>
            {flight.registration && (
              <span className="if-text-[10px] if-text-panel-muted if-font-mono">
                {flight.registration}
              </span>
            )}
          </div>
          {flight.aircraftType && (
            <div className="if-text-[10px] if-text-panel-muted if-mt-0.5 if-pl-3.5">
              {flight.aircraftType}
              {flight.operator && ` · ${flight.operator}`}
            </div>
          )}
        </div>
        <div
          className="if-flex if-items-center if-justify-center if-min-w-[32px] if-h-6 if-rounded if-px-1.5 if-text-[10px] if-font-bold if-flex-shrink-0"
          style={{ backgroundColor: `${scoreColor}15`, color: scoreColor }}
        >
          {flight.score}
        </div>
      </div>

      {/* Route */}
      {(flight.origin || flight.destination) && (
        <div className="if-text-[10px] if-text-panel-muted if-mb-1.5 if-pl-3.5 if-font-mono">
          {flight.origin || '???'} → {flight.destination || '???'}
        </div>
      )}

      {/* Reasons (first 2) */}
      <div className="if-pl-3.5 if-space-y-0.5">
        {flight.reasons.slice(0, 2).map((reason, i) => (
          <div key={i} className="if-flex if-items-start if-gap-1 if-text-[10px] if-text-panel-muted">
            <span className="if-text-category-interesting">✓</span>
            <span className="if-leading-tight">{reason}</span>
          </div>
        ))}
        {flight.reasons.length > 2 && (
          <div className="if-text-[9px] if-text-panel-muted if-opacity-60">
            +{flight.reasons.length - 2} more
          </div>
        )}
      </div>
    </button>
  );
};
