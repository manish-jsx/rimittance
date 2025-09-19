import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';

const NotificationScreen = ({ navigation }) => {
  const notifications = [
    { id: '1', message: 'ABC Corp - $2,000 due in 3 days', type: 'settlement' },
    { id: '2', message: 'XYZ Ltd - $3,000 due in 5 days', type: 'settlement' },
    { id: '3', message: 'Invoice #002 submitted successfully', type: 'invoice' },
  ];

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-6">Notifications</Text>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="py-3 border-b border-gray-200">
            <Text className="text-lg">{item.message}</Text>
          </View>
        )}
      />
      <View className="mt-6">
        <Text className="text-xl font-bold mb-4">Profile & Settings</Text>
        <Pressable
          onPress={() => navigation.navigate('Settings')}
          className="bg-gray-200 rounded-xl py-4 px-6"
        >
          <Text className="text-center font-semibold">Go to Settings</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default NotificationScreen;
