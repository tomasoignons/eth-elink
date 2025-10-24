import { BusStop } from '@/constants/bus-data';
import { useQuickRoutes } from '@/contexts/quick-routes-context';
import React from 'react';
import { Pressable, Text, View } from 'react-native';

interface QuickRoutesProps {
  onRouteSelected: (from: BusStop, to: BusStop) => void;
}

export default function QuickRoutes({ onRouteSelected }: QuickRoutesProps) {
  const { quickRoutes } = useQuickRoutes();

  return (
    <View className="mb-6">
      <View className="bg-eth-light p-3 rounded-t-xl border-b-2 border-eth-medium">
        <Text className="text-lg font-bold text-eth-darkest">Quick Routes</Text>
        <Text className="text-xs text-eth-dark">Tap for instant departure times</Text>
      </View>
      
      <View className="bg-white rounded-b-xl border-2 border-t-0 border-eth-light p-3">
        {quickRoutes.map((route, index) => (
          <Pressable
            key={index}
            className="bg-eth-lightest border-2 border-eth-light rounded-xl p-4 mb-3 last:mb-0"
            onPress={() => onRouteSelected(route.from, route.to)}
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-base font-semibold text-eth-darkest mb-1">
                  {route.label}
                </Text>
                <Text className="text-sm text-eth-medium">
                  Most popular route
                </Text>
              </View>
              <View className="bg-eth-medium px-3 py-2 rounded-lg">
                <Text className="text-lg text-eth-lightest">GO</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}