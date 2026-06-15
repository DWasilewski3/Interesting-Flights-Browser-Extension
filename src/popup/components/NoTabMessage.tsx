import React from 'react';

interface NoTabMessageProps {
  onRetry: () => void;
}

export const NoTabMessage: React.FC<NoTabMessageProps> = ({ onRetry }) => {
  const openFR24 = () => {
    chrome.tabs.create({ url: 'https://www.flightradar24.com' });
  };

  return (
    <div className="if-flex if-flex-col if-items-center if-justify-center if-h-full if-p-6 if-text-center">
      <svg className="if-w-14 if-h-14 if-text-panel-muted if-mb-4 if-opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>

      <h2 className="if-text-sm if-font-semibold if-text-panel-text if-mb-2">
        Flightradar24 tab required
      </h2>

      <p className="if-text-xs if-text-panel-muted if-mb-5 if-leading-relaxed if-max-w-[260px]">
        Open Flightradar24 in a tab, then come back here. The extension reads flight data through the FR24 page.
      </p>

      <div className="if-flex if-flex-col if-gap-2 if-w-full if-max-w-[200px]">
        <button
          onClick={openFR24}
          className="if-w-full if-py-2 if-rounded-lg if-bg-category-interesting if-text-white if-text-xs if-font-medium hover:if-opacity-90 if-transition-opacity"
        >
          Open Flightradar24
        </button>
        <button
          onClick={onRetry}
          className="if-w-full if-py-2 if-rounded-lg if-border if-border-panel-border if-text-panel-muted if-text-xs hover:if-text-panel-text hover:if-border-panel-muted if-transition-colors"
        >
          Retry connection
        </button>
      </div>
    </div>
  );
};
