import React, { useEffect, useCallback, useRef } from 'react';
import { useAppStore, loadPersistedState } from './store';
import { Header } from './components/Header';
import { CategoryTabs } from './components/CategoryTabs';
import { FlightList } from './components/FlightList';
import { FlightDetail } from './components/FlightDetail';
import { SettingsPanel } from './components/SettingsPanel';
import { NoTabMessage } from './components/NoTabMessage';
import { fetchFlights, getRegionBounds, checkFR24Tab } from '@/services/flightFetcher';
import { scoreFlights } from '@/scoring/scoreEngine';

export const App: React.FC = () => {
  const { settings, region, selectedFlightId, setFlights, setLoading, setError } = useAppStore();
  const [showSettings, setShowSettings] = React.useState(false);
  const [tabMissing, setTabMissing] = React.useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setTabMissing(false);
    try {
      const bounds = getRegionBounds(region);
      const flights = await fetchFlights(bounds);
      const scored = scoreFlights(flights, settings);
      setFlights(scored);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      if (msg.startsWith('FR24_')) {
        setTabMissing(true);
        setError(null);
      } else {
        setError(msg);
      }
      setLoading(false);
    }
  }, [region, settings, setFlights, setLoading, setError]);

  useEffect(() => {
    loadPersistedState().then(() => {
      checkFR24Tab().then((available) => {
        if (!available) {
          setTabMissing(true);
        } else {
          refresh();
        }
      });
    });
  }, []);

  useEffect(() => {
    if (tabMissing) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(refresh, settings.refreshRate);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [refresh, settings.refreshRate, tabMissing]);

  if (tabMissing) {
    return <NoTabMessage onRetry={refresh} />;
  }

  if (showSettings) {
    return <SettingsPanel onClose={() => setShowSettings(false)} />;
  }

  if (selectedFlightId) {
    return <FlightDetail />;
  }

  return (
    <div className="if-flex if-flex-col if-h-full">
      <Header onSettingsClick={() => setShowSettings(true)} onRefresh={refresh} />
      <CategoryTabs />
      <FlightList />
    </div>
  );
};
