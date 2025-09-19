import React from 'react';
import { View, Text, Pressable } from 'react-native';

const InvoiceScreen = ({ navigation }) => {
  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-6">Invoice #001</Text>
      <View className="mb-4">
        <Text className="text-gray-600 mb-2">Customer</Text>
        <Text className="text-lg">ABC Corp.</Text>
      </View>
      <View className="mb-6">
        <Text className="text-gray-600 mb-2">Email</Text>
        <Text className="text-lg">abc@corp.com</Text>
      </View>
      <Pressable
        onPress={() => navigation.navigate('Submitted')}
        className="bg-teal-500 rounded-xl py-4"
      >
        <Text className="text-center text-white font-semibold">Send Invoice</Text>
      </Pressable>
    </View>
  );
};

export default InvoiceScreen;
