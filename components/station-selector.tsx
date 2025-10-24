import { BUS_STOPS, BusStop } from '@/constants/bus-data';
import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import QuickRoutes from './quick-routes';

interface StationSelectorProps {
  onRouteSelected: (from: BusStop, to: BusStop) => void;
}

interface DragConnection {
  from: BusStop | null;
  to: BusStop | null;
  isActive: boolean;
}

export default function StationSelector({ onRouteSelected }: StationSelectorProps) {
  const [dragConnection, setDragConnection] = useState<DragConnection>({
    from: null,
    to: null,
    isActive: false,
  });
  const [selectedRoute, setSelectedRoute] = useState<{ from: BusStop; to: BusStop } | null>(null);

  const handleStationPress = (station: BusStop, isStart: boolean) => {
    if (isStart) {
      // Starting a new connection
      setDragConnection({
        from: station,
        to: null,
        isActive: true,
      });
    } else {
      // Completing a connection
      if (dragConnection.from && dragConnection.from.id !== station.id) {
        const route = { from: dragConnection.from, to: station };
        setSelectedRoute(route);
        onRouteSelected(dragConnection.from, station);
        setDragConnection({ from: null, to: null, isActive: false });
      }
    }
  };

  const handleLongPress = (station: BusStop) => {
    setDragConnection({
      from: station,
      to: null,
      isActive: true,
    });
  };

  const renderStation = (station: BusStop, isDestination: boolean = false) => {
    const isSelected = selectedRoute && 
      ((selectedRoute.from.id === station.id && !isDestination) ||
       (selectedRoute.to.id === station.id && isDestination));
    
    const isDragSource = dragConnection.from?.id === station.id;
    const canBeTarget = dragConnection.isActive && 
      dragConnection.from?.id !== station.id && 
      isDestination;

    // Determine styling based on state
    let buttonStyle = { ...styles.stationButton };
    let textStyle = { ...styles.stationText };
    
    if (isSelected) {
      buttonStyle = { ...buttonStyle, ...styles.selectedButton };
      textStyle = { ...textStyle, ...styles.selectedText };
    } else if (isDragSource) {
      buttonStyle = { ...buttonStyle, ...styles.dragSourceButton };
      textStyle = { ...textStyle, ...styles.dragSourceText };
    } else if (canBeTarget) {
      buttonStyle = { ...buttonStyle, ...styles.targetButton };
      textStyle = { ...textStyle, ...styles.targetText };
    } else {
      buttonStyle = { ...buttonStyle, ...styles.defaultButton };
      textStyle = { ...textStyle, ...styles.defaultText };
    }

    return (
      <Pressable
        key={station.id}
        style={buttonStyle}
        onPress={() => handleStationPress(station, !isDestination)}
        onLongPress={() => !isDestination && handleLongPress(station)}
      >
        <Text style={textStyle}>
          {station.displayName}
        </Text>
        {isSelected && (
          <View style={styles.selectedIndicator} />
        )}
        {canBeTarget && (
          <Text style={styles.tapHint}>Tap to select</Text>
        )}
      </Pressable>
    );
  };

  const clearSelection = () => {
    setSelectedRoute(null);
    setDragConnection({ from: null, to: null, isActive: false });
  };

  return (
    <View className="flex-1 bg-eth-lightest">
      <ScrollView 
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="bg-eth-darkest p-4 rounded-xl mb-6">
          <Text className="text-center text-2xl font-bold text-eth-lightest">ETH Link</Text>
          <Text className="text-center text-sm text-eth-light mt-1">Select your journey</Text>
        </View>
        
        {/* Quick Routes */}
        {!selectedRoute && !dragConnection.isActive && (
          <QuickRoutes onRouteSelected={onRouteSelected} />
        )}
        
        {selectedRoute && (
          <View className="bg-eth-medium mb-6 p-4 rounded-xl border-2 border-eth-dark shadow-lg">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-xs font-medium text-eth-lightest uppercase tracking-wide">Selected Route</Text>
              <Pressable onPress={clearSelection} className="bg-eth-lightest px-3 py-1.5 rounded-lg">
                <Text className="text-eth-darkest text-xs font-semibold">Clear</Text>
              </Pressable>
            </View>
            <View className="flex-row items-center justify-center">
              <View className="flex-1 items-center">
                <Text className="text-base font-bold text-eth-lightest">{selectedRoute.from.displayName}</Text>
                <Text className="text-xs text-eth-light">From</Text>
              </View>
              <View className="mx-4 bg-eth-lightest p-2 rounded-full">
                <Text className="text-lg font-bold text-eth-darkest">→</Text>
              </View>
              <View className="flex-1 items-center">
                <Text className="text-base font-bold text-eth-lightest">{selectedRoute.to.displayName}</Text>
                <Text className="text-xs text-eth-light">To</Text>
              </View>
            </View>
          </View>
        )}

        {/* SBB-inspired vertical selection */}
        <View className="flex flex-row justify-between gap-3 lg:flex-col">
          {/* From Station Section */}
          <View className="mb-6">
            <View className="bg-eth-light p-3 rounded-t-xl border-b-2 border-eth-medium">
              <Text className="text-lg font-bold text-eth-darkest">From</Text>
              <Text className="text-xs text-eth-dark">Select departure station</Text>
            </View>
            <View className="bg-white rounded-b-xl border-2 border-t-0 border-eth-light p-3">
              <View className="flex-wrap lg:flex-row justify-between">
                {BUS_STOPS.map(station => renderStation(station, false))}
              </View>
            </View>
          </View>

          {/* To Station Section */}
          <View className="mb-6">
            <View className="bg-eth-light p-3 rounded-t-xl border-b-2 border-eth-medium">
              <Text className="text-lg font-bold text-eth-darkest">To</Text>
              <Text className="text-xs text-eth-dark">Select destination station</Text>
            </View>
            <View className="bg-white rounded-b-xl border-2 border-t-0 border-eth-light p-3">
              <View className="flex-wrap lg:flex-row justify-between">
                {BUS_STOPS.map(station => renderStation(station, true))}
              </View>
            </View>
          </View>
        </View>

        {dragConnection.isActive && (
          <View className="bg-eth-medium p-4 rounded-xl border-2 border-eth-dark">
            <View className="flex-row items-center justify-center">
              <View className="bg-eth-lightest p-2 rounded-full mr-3">
                <Text className="text-sm text-eth-darkest">ℹ</Text>
              </View>
              <Text className="text-center text-eth-lightest font-medium flex-1">
                Now select your destination station
              </Text>
            </View>
          </View>
        )}

        {!dragConnection.isActive && !selectedRoute && (
          <View className="bg-eth-light p-4 rounded-xl border border-eth-medium">
            <Text className="text-center text-eth-darkest text-sm">
              Tap a departure station to begin
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  stationButton: {
    flex: 1,
    marginHorizontal: 4,
    marginVertical: 4,
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 60,
  },
  stationText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  selectedButton: {
    backgroundColor: '#344e41',
    borderColor: '#344e41',
  },
  selectedText: {
    color: '#dad7cd',
  },
  dragSourceButton: {
    backgroundColor: '#588157',
    borderColor: '#3a5a40',
  },
  dragSourceText: {
    color: '#dad7cd',
  },
  targetButton: {
    backgroundColor: '#a3b18a',
    borderColor: '#588157',
  },
  targetText: {
    color: '#344e41',
  },
  defaultButton: {
    backgroundColor: '#dad7cd',
    borderColor: '#a3b18a',
  },
  defaultText: {
    color: '#344e41',
  },
  selectedIndicator: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#dad7cd',
    borderRadius: 6,
    width: 12,
    height: 12,
  },
  tapHint: {
    fontSize: 12,
    color: '#3a5a40',
    marginTop: 4,
  },
});