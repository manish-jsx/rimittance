import React from 'react';
import { View, Text, Pressable } from 'react-native';

const SubmittedScreen = ({ navigation }) => {
  return (
    <View className="flex-1 bg-white p-6 justify-center items-center">
      <Text className="text-6xl mb-6">✅</Text>
      <Text className="text-xl font-bold mb-4">Invoice Submitted Successfully</Text>
      <Pressable
        onPress={() => navigation.navigate('Remittance')}
        className="bg-teal-500 rounded-xl py-4 px-8"
      >
        <Text className="text-center text-white font-semibold">Done</Text>
      </Pressable>
    </View>
  );
};

export default SubmittedScreen;
