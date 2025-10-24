import { BusStop, getRoute } from '@/constants/bus-data';
import { calculateNextDeparture, formatMinutesUntil, formatTime, getAllDeparturesToday } from '@/utils/bus-utils';
import React, { useEffect, useState } from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View
} from 'react-native';

interface DepartureDisplayProps {
  fromStation: BusStop;
  toStation: BusStop;
  onBack: () => void;
}

export default function DepartureDisplay({ fromStation, toStation, onBack }: DepartureDisplayProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);

  // Update time every 30 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  const route = getRoute(fromStation.id, toStation.id);
  if (!route) {
    return (
      <View className="flex-1 bg-eth-lightest">
        <View className="p-4">
          {/* Header */}
          <View className="flex-row items-center bg-eth-darkest p-4 rounded-lg mb-4">
            <Pressable onPress={onBack} className="mr-4 bg-eth-medium px-3 py-2 rounded-lg">
              <Text className="text-white text-base">← Back</Text>
            </Pressable>
            <Text className="flex-1 text-center text-2xl font-bold text-eth-lightest">ETH Link</Text>
          </View>

          {/* Route Information */}
          <View className="bg-eth-light rounded-2xl mb-8 p-5 border-2 border-eth-medium">
            <View className="flex-row items-center justify-center">
              <Text className="text-lg font-semibold flex-1 text-center text-eth-darkest">{fromStation.displayName}</Text>
              <Text className="text-2xl mx-4 text-eth-dark font-bold">→</Text>
              <Text className="text-lg font-semibold flex-1 text-center text-eth-darkest">{toStation.displayName}</Text>
            </View>
          </View>

          {/* No Route Message */}
          <View className="bg-red-100 border-2 border-red-300 rounded-2xl p-6">
            <View className="items-center">
              <Text className="text-xl font-bold text-red-800 mb-2 text-center">
                No buses available
              </Text>
              <Text className="text-base text-red-600 text-center mb-4">
                There are currently no bus connections between these stations.
              </Text>
              <Text className="text-sm text-red-500 text-center">
                Please check the ETH Link schedule or try a different route.
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  }

  const nextDeparture = calculateNextDeparture(route, currentTime);
  const allDepartures = getAllDeparturesToday(route, currentTime);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setCurrentTime(new Date());
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const getStatusColor = () => {
    if (!nextDeparture.isOperating) return '#F44336';
    if (nextDeparture.minutesUntilDeparture <= 5) return '#FF9800';
    return '#4CAF50';
  };

  const renderUpcomingDepartures = () => {
    const upcomingDepartures = allDepartures.filter(departure => 
      departure.getTime() > currentTime.getTime()
    ).slice(0, 5);

    if (upcomingDepartures.length === 0) {
      return (
        <Text className="text-center text-eth-dark text-base italic">
          No more departures today
        </Text>
      );
    }

    return upcomingDepartures.map((departure, index) => {
      const minutesUntil = Math.ceil((departure.getTime() - currentTime.getTime()) / (1000 * 60));
      return (
        <View key={index} className="flex-row justify-between items-center py-3 px-4 bg-eth-lightest rounded-lg mb-2 border border-eth-light">
          <Text className="text-base font-semibold text-eth-darkest">
            {formatTime(departure)}
          </Text>
          <Text className="text-sm text-eth-dark font-medium">
            {formatMinutesUntil(minutesUntil)}
          </Text>
        </View>
      );
    });
  };

  return (
    <ScrollView
      className="flex-1 bg-eth-lightest"
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View className="p-4">
        {/* Header */}
        <View className="flex-row items-center bg-eth-darkest p-4 rounded-lg mb-4">
                    <Pressable onPress={onBack} className="mr-4 bg-eth-medium px-3 py-2 rounded-lg">
            <Text className="text-white text-base">← Back</Text>
          </Pressable>
          <Text className="flex-1 text-center text-2xl font-bold text-eth-lightest">ETH Link</Text>
        </View>

        {/* Route Information */}
        <View className="bg-eth-light rounded-2xl mb-8 p-5 border-2 border-eth-medium">
          <View className="flex-row items-center justify-center">
            <Text className="text-lg font-semibold flex-1 text-center text-eth-darkest">{fromStation.displayName}</Text>
            <Text className="text-2xl mx-4 text-eth-dark font-bold">→</Text>
            <Text className="text-lg font-semibold flex-1 text-center text-eth-darkest">{toStation.displayName}</Text>
          </View>
        </View>

        {/* Next Departure Card */}
        <View className="bg-eth-light rounded-2xl mb-5 p-6 border-l-4 border-eth-medium shadow-lg">
          <View className="items-center">
            <Text className="mb-4 text-center text-lg font-semibold text-eth-darkest">
              Next Departure
            </Text>
            
            <View className="items-center bg-eth-lightest p-4 rounded-xl">
              <Text className="text-4xl font-bold mb-1 text-eth-darkest">
                {formatTime(nextDeparture.nextDepartureTime)}
              </Text>
              <Text className="text-lg text-eth-dark font-medium">
                {formatMinutesUntil(nextDeparture.minutesUntilDeparture)}
              </Text>
            </View>

            {!nextDeparture.isOperating && (
              <Text className="text-center text-red-600 text-base font-medium mt-3 bg-red-100 px-3 py-1 rounded-lg">
                Service not operating today
              </Text>
            )}
          </View>
        </View>

        {/* Current Time */}
        <View className="bg-eth-medium border-2 border-eth-dark rounded-lg mb-5 p-4">
          <View className="flex-col items-center">
            <Text className="text-sm text-eth-lightest mb-1">Current Time</Text>
            <Text className="text-xl font-semibold text-eth-lightest">
              {formatTime(currentTime)}
            </Text>
          </View>
        </View>

        {/* Upcoming Departures */}
        <View className="bg-eth-light rounded-2xl border-2 border-eth-medium shadow-lg mb-5 p-5">
          <View>
            <Text className="text-center mb-4 text-lg font-semibold text-eth-darkest">
              Upcoming Departures Today
            </Text>
            <View>
              {renderUpcomingDepartures()}
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}