import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';

const SettingsScreen = () => {
  const settingsOptions = [
    'Company',
    'Bank Details',
    'GST/Tax',
    'Language',
    'Currency',
    'White-label',
  ];

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-6">Settings</Text>
      <ScrollView>
        {settingsOptions.map((option, index) => (
          <Pressable
            key={index}
            className="py-4 border-b border-gray-200"
          >
            <Text className="text-lg">{option}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

export default SettingsScreen;
