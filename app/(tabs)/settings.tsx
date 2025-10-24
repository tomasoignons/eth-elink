import { BUS_STOPS, BusStop } from '@/constants/bus-data';
import { useQuickRoutes } from '@/contexts/quick-routes-context';
import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function SettingsScreen() {
  const { quickRoutes, addQuickRoute: addRouteToContext, removeQuickRoute: removeRouteFromContext } = useQuickRoutes();
  const [isAdding, setIsAdding] = useState(false);
  const [selectedFrom, setSelectedFrom] = useState<BusStop | null>(null);
  const [selectedTo, setSelectedTo] = useState<BusStop | null>(null);

  const handleAddQuickRoute = () => {
    if (!selectedFrom || !selectedTo) {
      Alert.alert('Error', 'Please select both departure and arrival stations');
      return;
    }

    if (selectedFrom.id === selectedTo.id) {
      Alert.alert('Error', 'Departure and arrival stations must be different');
      return;
    }

    addRouteToContext(selectedFrom, selectedTo);
    
    setIsAdding(false);
    setSelectedFrom(null);
    setSelectedTo(null);
  };

  const handleRemoveQuickRoute = (id: string) => {
    Alert.alert(
      'Remove Quick Route',
      'Are you sure you want to remove this quick route?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            removeRouteFromContext(id);
          }
        }
      ]
    );
  };

  const renderStationSelector = (
    title: string,
    selected: BusStop | null,
    onSelect: (station: BusStop) => void
  ) => (
    <View className="mb-4">
      <Text className="text-lg font-semibold mb-2 text-eth-darkest">{title}</Text>
      <View className="flex-row flex-wrap gap-2">
        {BUS_STOPS.map(station => {
          const isSelected = selected?.id === station.id;
          return (
            <Pressable
              key={station.id}
              onPress={() => onSelect(station)}
              className={`px-3 py-2 rounded-lg border-2 ${
                isSelected
                  ? 'bg-eth-darkest border-eth-darkest'
                  : 'bg-eth-lightest border-eth-light'
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  isSelected ? 'text-eth-lightest' : 'text-eth-darkest'
                }`}
              >
                {station.displayName}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  return (
    <ScrollView className="flex-1 bg-eth-lightest" style={styles.container}>
      <View className="p-4 bg-eth-lightest">
        {/* Header */}
        <View className="bg-eth-darkest p-4 rounded-xl mb-6">
          <Text className="text-center text-2xl font-bold text-eth-lightest">Settings</Text>
          <Text className="text-center text-sm text-eth-light mt-1">Manage your quick routes</Text>
        </View>

        {/* Quick Routes List */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-eth-darkest mb-4">Quick Routes</Text>
          {quickRoutes.length === 0 ? (
            <View className="bg-eth-light p-4 rounded-xl">
              <Text className="text-center text-eth-dark">No quick routes configured</Text>
            </View>
          ) : (
            quickRoutes.map(route => (
              <View key={route.id} className="bg-eth-light p-4 rounded-xl mb-3 border border-eth-medium">
                <View className="flex-row justify-between items-center">
                  <View className="flex-1">
                    <Text className="text-lg font-semibold text-eth-darkest">{route.label}</Text>
                    <Text className="text-sm text-eth-dark">
                      From {route.from.displayName} to {route.to.displayName}
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => handleRemoveQuickRoute(route.id)}
                    className="bg-red-500 px-3 py-2 rounded-lg"
                  >
                    <Text className="text-white text-sm font-semibold">Remove</Text>
                  </Pressable>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Add New Route Section */}
        {!isAdding ? (
          <Pressable
            onPress={() => setIsAdding(true)}
            className="bg-eth-medium p-4 rounded-xl border-2 border-eth-dark"
          >
            <Text className="text-center text-eth-lightest text-lg font-semibold">
              + Add New Quick Route
            </Text>
          </Pressable>
        ) : (
          <View className="bg-white p-4 rounded-xl border-2 border-eth-medium">
            <Text className="text-xl font-bold text-eth-darkest mb-4">Add New Quick Route</Text>
            
            {renderStationSelector('From Station', selectedFrom, setSelectedFrom)}
            {renderStationSelector('To Station', selectedTo, setSelectedTo)}

            <View className="flex-row gap-3 mt-4">
              <Pressable
                onPress={() => {
                  setIsAdding(false);
                  setSelectedFrom(null);
                  setSelectedTo(null);
                }}
                className="flex-1 bg-gray-500 p-3 rounded-lg"
              >
                <Text className="text-center text-white font-semibold">Cancel</Text>
              </Pressable>
              <Pressable
                onPress={handleAddQuickRoute}
                className="flex-1 bg-eth-darkest p-3 rounded-lg"
              >
                <Text className="text-center text-eth-lightest font-semibold">Add Route</Text>
              </Pressable>
            </View>
          </View>
        )}

        {/* Widget Information */}
        <View className="mt-6 bg-eth-light p-4 rounded-xl border border-eth-medium">
          <Text className="text-lg font-bold text-eth-darkest mb-2">Widget Support</Text>
          <Text className="text-sm text-eth-dark mb-2">
            To add widgets to your phone's home screen with these quick routes:
          </Text>
          <Text className="text-sm text-eth-dark">
            • iOS: Long press the home screen → tap "+" → search for "ETH Link"
          </Text>
          <Text className="text-sm text-eth-dark">
            • Android: Long press the home screen → tap "Widgets" → find "ETH Link"
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 30, // corresponds to Tailwind pt-10 (10 * 4px = 40)
  },
});