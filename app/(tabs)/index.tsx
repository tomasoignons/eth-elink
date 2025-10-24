import DepartureDisplay from '@/components/departure-display';
import StationSelector from '@/components/station-selector';
import { BusStop } from '@/constants/bus-data';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const [selectedRoute, setSelectedRoute] = useState<{from: BusStop, to: BusStop} | null>(null);

  const handleRouteSelected = (from: BusStop, to: BusStop) => {
    setSelectedRoute({ from, to });
  };

  const handleBack = () => {
    setSelectedRoute(null);
  };

  return (
    <View style={styles.container}>
      {selectedRoute ? (
        <DepartureDisplay
          fromStation={selectedRoute.from}
          toStation={selectedRoute.to}
          onBack={handleBack}
        />
      ) : (
        <StationSelector onRouteSelected={handleRouteSelected} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30, // corresponds to Tailwind pt-10 (10 * 4px = 40)
  },
});
