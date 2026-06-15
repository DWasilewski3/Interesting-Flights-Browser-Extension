import React from 'react';
import { useAppStore } from '../store';
import type { Settings } from '@/shared/types';

interface SettingsPanelProps {
  onClose: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ onClose }) => {
  const { settings, updateSettings } = useAppStore();

  const handleChange = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    updateSettings({ [key]: value });
  };

  return (
    <div className="if-flex if-flex-col if-h-full">
      {/* Header */}
      <div className="if-flex if-items-center if-gap-2 if-px-3 if-py-2.5 if-border-b if-border-panel-border if-bg-panel-surface">
        <button
          onClick={onClose}
          className="if-p-1 if-rounded if-text-panel-muted hover:if-text-panel-text hover:if-bg-panel-bg if-transition-colors"
        >
          <svg className="if-w-4 if-h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="if-text-sm if-font-semibold if-text-panel-text">Settings</h2>
      </div>

      {/* Body */}
      <div className="if-flex-1 if-overflow-y-auto if-p-4 if-space-y-5">
        {/* Scoring */}
        <Section title="Scoring">
          <SliderSetting
            label="Minimum Score"
            value={settings.minimumScore}
            min={0}
            max={100}
            step={5}
            format={(v) => String(v)}
            onChange={(v) => handleChange('minimumScore', v)}
          />
        </Section>

        {/* Refresh */}
        <Section title="Refresh">
          <SliderSetting
            label="Refresh Rate"
            value={settings.refreshRate}
            min={5000}
            max={60000}
            step={5000}
            format={(v) => `${v / 1000}s`}
            onChange={(v) => handleChange('refreshRate', v)}
          />
        </Section>

        {/* Categories */}
        <Section title="Categories">
          <ToggleSetting label="Military" checked={settings.enableMilitary} onChange={(v) => handleChange('enableMilitary', v)} />
          <ToggleSetting label="Emergencies" checked={settings.enableEmergencies} onChange={(v) => handleChange('enableEmergencies', v)} />
          <ToggleSetting label="Historic" checked={settings.enableHistoric} onChange={(v) => handleChange('enableHistoric', v)} />
          <ToggleSetting label="Rare Aircraft" checked={settings.enableRare} onChange={(v) => handleChange('enableRare', v)} />
        </Section>

        {/* Display */}
        <Section title="Display">
          <ToggleSetting label="Compact Mode" checked={settings.compactMode} onChange={(v) => handleChange('compactMode', v)} />
        </Section>
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <h3 className="if-text-[10px] if-font-medium if-text-panel-muted if-uppercase if-tracking-wider if-mb-2">{title}</h3>
    <div className="if-space-y-3">{children}</div>
  </div>
);

const SliderSetting: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
}> = ({ label, value, min, max, step, format, onChange }) => (
  <div>
    <div className="if-flex if-items-center if-justify-between if-mb-1">
      <span className="if-text-xs if-text-panel-text">{label}</span>
      <span className="if-text-xs if-font-mono if-text-panel-muted">{format(value)}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="if-w-full if-h-1.5 if-rounded-full if-appearance-none if-cursor-pointer if-bg-panel-border [&::-webkit-slider-thumb]:if-appearance-none [&::-webkit-slider-thumb]:if-w-3 [&::-webkit-slider-thumb]:if-h-3 [&::-webkit-slider-thumb]:if-rounded-full [&::-webkit-slider-thumb]:if-bg-category-interesting"
    />
  </div>
);

const ToggleSetting: React.FC<{ label: string; checked: boolean; onChange: (v: boolean) => void }> = ({
  label,
  checked,
  onChange,
}) => (
  <label className="if-flex if-items-center if-justify-between if-cursor-pointer if-group">
    <span className="if-text-xs if-text-panel-text group-hover:if-text-white if-transition-colors">{label}</span>
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`if-relative if-w-8 if-h-[18px] if-rounded-full if-transition-colors ${
        checked ? 'if-bg-category-interesting' : 'if-bg-panel-border'
      }`}
    >
      <div
        className={`if-absolute if-top-[3px] if-w-3 if-h-3 if-rounded-full if-bg-white if-shadow if-transition-transform ${
          checked ? 'if-left-[14px]' : 'if-left-[3px]'
        }`}
      />
    </button>
  </label>
);
