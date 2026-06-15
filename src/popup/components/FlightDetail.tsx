import React from 'react';
import { useAppStore } from '../store';
import { CATEGORY_COLORS } from '@/shared/constants';
import { getTopCategory } from '@/scoring/scoreEngine';

export const FlightDetail: React.FC = () => {
  const { flights, selectedFlightId, selectFlight } = useAppStore();
  const flight = flights.find((f) => f.id === selectedFlightId);

  if (!flight) {
    selectFlight(null);
    return null;
  }

  const topCategory = getTopCategory(flight.categories);
  const categoryColor = CATEGORY_COLORS[topCategory] || CATEGORY_COLORS.Interesting;

  const scoreColor = flight.score >= 200
    ? '#f85149'
    : flight.score >= 100
      ? '#d29922'
      : flight.score >= 50
        ? '#58a6ff'
        : '#3fb950';

  return (
    <div className="if-flex if-flex-col if-h-full">
      {/* Header */}
      <div className="if-flex if-items-center if-gap-2 if-px-3 if-py-2.5 if-border-b if-border-panel-border if-bg-panel-surface">
        <button
          onClick={() => selectFlight(null)}
          className="if-p-1 if-rounded if-text-panel-muted hover:if-text-panel-text hover:if-bg-panel-bg if-transition-colors"
        >
          <svg className="if-w-4 if-h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="if-flex-1 if-min-w-0">
          <div className="if-text-sm if-font-bold if-font-mono if-text-panel-text if-truncate">
            {flight.callsign}
          </div>
        </div>
        <div
          className="if-px-2.5 if-py-1 if-rounded if-text-sm if-font-bold"
          style={{ backgroundColor: `${scoreColor}15`, color: scoreColor }}
        >
          {flight.score}
        </div>
      </div>

      {/* Body */}
      <div className="if-flex-1 if-overflow-y-auto if-p-3 if-space-y-4">
        {/* Info Grid */}
        <div className="if-grid if-grid-cols-2 if-gap-2">
          <InfoItem label="Aircraft" value={flight.aircraftType || '—'} />
          <InfoItem label="Registration" value={flight.registration || '—'} />
          <InfoItem label="Operator" value={flight.operator || '—'} />
          <InfoItem label="Squawk" value={flight.squawk || '—'} />
          <InfoItem label="Altitude" value={flight.altitude ? `${flight.altitude.toLocaleString()} ft` : '—'} />
          <InfoItem label="Speed" value={flight.speed ? `${flight.speed} kts` : '—'} />
          <InfoItem label="Origin" value={flight.origin || '—'} />
          <InfoItem label="Destination" value={flight.destination || '—'} />
        </div>

        {/* Categories */}
        <div>
          <h3 className="if-text-[10px] if-font-medium if-text-panel-muted if-uppercase if-tracking-wider if-mb-1.5">Categories</h3>
          <div className="if-flex if-flex-wrap if-gap-1.5">
            {flight.categories.map((cat) => (
              <span
                key={cat}
                className="if-px-2 if-py-0.5 if-rounded if-text-[11px] if-font-medium"
                style={{
                  backgroundColor: `${CATEGORY_COLORS[cat]}15`,
                  color: CATEGORY_COLORS[cat],
                }}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Why is this interesting? */}
        <div>
          <h3 className="if-text-[10px] if-font-medium if-text-panel-muted if-uppercase if-tracking-wider if-mb-1.5">
            Why is this interesting?
          </h3>
          <div className="if-space-y-1.5 if-bg-panel-surface if-rounded-lg if-p-3 if-border if-border-panel-border">
            {flight.reasons.map((reason, i) => (
              <div key={i} className="if-flex if-items-start if-gap-2">
                <span className="if-text-category-interesting if-mt-0.5 if-text-xs">✓</span>
                <span className="if-text-xs if-text-panel-text if-leading-relaxed">{reason}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Position */}
        <div>
          <h3 className="if-text-[10px] if-font-medium if-text-panel-muted if-uppercase if-tracking-wider if-mb-1.5">Position</h3>
          <div className="if-text-xs if-text-panel-muted if-font-mono">
            {flight.latitude.toFixed(4)}°, {flight.longitude.toFixed(4)}°
            {flight.heading !== undefined && ` · HDG ${flight.heading}°`}
          </div>
        </div>

        {/* Link to FR24 */}
        <a
          href={`https://www.flightradar24.com/${flight.callsign}`}
          target="_blank"
          rel="noopener noreferrer"
          className="if-flex if-items-center if-justify-center if-gap-2 if-w-full if-py-2 if-rounded-lg if-border if-border-panel-border if-text-xs if-text-panel-muted hover:if-text-panel-text hover:if-border-panel-muted if-transition-colors"
          style={{ borderColor: `${categoryColor}40` }}
        >
          <svg className="if-w-3.5 if-h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          View on Flightradar24
        </a>
      </div>
    </div>
  );
};

const InfoItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="if-bg-panel-surface if-rounded if-px-2.5 if-py-1.5 if-border if-border-panel-border">
    <div className="if-text-[9px] if-text-panel-muted if-uppercase if-tracking-wider">{label}</div>
    <div className="if-text-xs if-text-panel-text if-font-mono if-mt-0.5 if-truncate">{value}</div>
  </div>
);
