import React from 'react';
import { View, Text, FlatList } from 'react-native';

const RemittanceScreen = () => {
  const remittances = [
    { id: '1', company: 'ABC Corp', amount: '$2,000' },
    { id: '2', company: 'XYZ Ltd', amount: '$3,000' },
    { id: '3', company: 'Tech Solutions', amount: '$1,500' },
  ];

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-6">Remittances</Text>
      <View className="mb-6">
        <Text className="text-lg">Pending: $5,000</Text>
        <Text className="text-lg">Settled: $15,000</Text>
      </View>
      <FlatList
        data={remittances}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="flex-row justify-between py-3 border-b border-gray-200">
            <Text className="text-lg">{item.company}</Text>
            <Text className="text-lg font-semibold">{item.amount}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default RemittanceScreen;
