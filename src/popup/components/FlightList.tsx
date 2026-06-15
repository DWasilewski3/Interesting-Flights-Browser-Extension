import React from 'react';
import { useAppStore, getFilteredFlights } from '../store';
import { FlightCard } from './FlightCard';

export const FlightList: React.FC = () => {
  const { flights, activeCategory, isLoading, error } = useAppStore();
  const filtered = getFilteredFlights(flights, activeCategory);

  if (error) {
    return (
      <div className="if-flex-1 if-flex if-flex-col if-items-center if-justify-center if-p-6 if-text-center">
        <svg className="if-w-10 if-h-10 if-text-category-emergency if-mb-3 if-opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        <p className="if-text-sm if-text-category-emergency if-mb-1">Failed to fetch</p>
        <p className="if-text-xs if-text-panel-muted">{error}</p>
      </div>
    );
  }

  if (isLoading && flights.length === 0) {
    return (
      <div className="if-flex-1 if-flex if-flex-col if-items-center if-justify-center if-p-6">
        <svg className="if-w-8 if-h-8 if-text-panel-muted if-animate-spin if-mb-3" fill="none" viewBox="0 0 24 24">
          <circle className="if-opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="if-opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <p className="if-text-sm if-text-panel-muted">Scanning airspace...</p>
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <div className="if-flex-1 if-flex if-flex-col if-items-center if-justify-center if-p-6 if-text-center">
        <svg className="if-w-10 if-h-10 if-text-panel-muted if-mb-3 if-opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <p className="if-text-sm if-text-panel-muted">No interesting flights found</p>
        <p className="if-text-xs if-text-panel-muted if-mt-1">Try a different region or lower the minimum score</p>
      </div>
    );
  }

  return (
    <div className="if-flex-1 if-overflow-y-auto if-p-1.5 if-space-y-1">
      {filtered.map((flight) => (
        <FlightCard key={flight.id} flight={flight} />
      ))}
    </div>
  );
};
