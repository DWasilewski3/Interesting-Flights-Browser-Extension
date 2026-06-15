import React from 'react';
import { useAppStore } from '../store';
import { getAvailableRegions } from '@/services/flightFetcher';

interface HeaderProps {
  onSettingsClick: () => void;
  onRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSettingsClick, onRefresh }) => {
  const { flights, isLoading, lastUpdate, region, setRegion } = useAppStore();
  const regions = getAvailableRegions();

  const timeAgo = lastUpdate
    ? `${Math.floor((Date.now() - lastUpdate) / 1000)}s ago`
    : 'never';

  return (
    <div className="if-px-3 if-py-2.5 if-border-b if-border-panel-border if-bg-panel-surface">
      {/* Top row */}
      <div className="if-flex if-items-center if-justify-between if-mb-2">
        <div className="if-flex if-items-center if-gap-2">
          <svg className="if-w-5 if-h-5 if-text-category-interesting" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
          <h1 className="if-text-sm if-font-semibold if-text-panel-text">Interesting Flights</h1>
        </div>
        <div className="if-flex if-items-center if-gap-1">
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="if-p-1.5 if-rounded if-text-panel-muted hover:if-text-panel-text hover:if-bg-panel-bg if-transition-colors disabled:if-opacity-50"
            title="Refresh"
          >
            <svg className={`if-w-3.5 if-h-3.5 ${isLoading ? 'if-animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          <button
            onClick={onSettingsClick}
            className="if-p-1.5 if-rounded if-text-panel-muted hover:if-text-panel-text hover:if-bg-panel-bg if-transition-colors"
            title="Settings"
          >
            <svg className="if-w-3.5 if-h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Bottom row: region selector + stats */}
      <div className="if-flex if-items-center if-justify-between">
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="if-bg-panel-bg if-border if-border-panel-border if-rounded if-px-2 if-py-1 if-text-xs if-text-panel-text if-cursor-pointer hover:if-border-panel-muted if-transition-colors"
        >
          {regions.map((r) => (
            <option key={r.id} value={r.id}>{r.label}</option>
          ))}
        </select>
        <div className="if-text-[10px] if-text-panel-muted">
          {flights.length} found · {timeAgo}
        </div>
      </div>
    </div>
  );
};
