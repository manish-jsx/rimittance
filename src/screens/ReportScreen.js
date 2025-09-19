import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Svg, Rect, Text as SvgText } from 'react-native-svg';

const ReportScreen = () => {
  const [activeTab, setActiveTab] = useState('Daily');

  const tabs = ['Daily', 'Weekly', 'Monthly'];

  const chartData = [
    { label: 'Mon', value: 20 },
    { label: 'Tue', value: 35 },
    { label: 'Wed', value: 25 },
    { label: 'Thu', value: 40 },
    { label: 'Fri', value: 30 },
  ];

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-6">Reports & Audit</Text>
      <View className="flex-row mb-6">
        {tabs.map((tab) => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg mr-2 ${activeTab === tab ? 'bg-teal-500' : 'bg-gray-200'}`}
          >
            <Text className={`font-semibold ${activeTab === tab ? 'text-white' : 'text-gray-700'}`}>{tab}</Text>
          </Pressable>
        ))}
      </View>
      <Svg height="200" width="300">
        {chartData.map((item, index) => (
          <Rect
            key={index}
            x={index * 60}
            y={200 - item.value * 5}
            width="40"
            height={item.value * 5}
            fill="#14b8a6"
          />
        ))}
        {chartData.map((item, index) => (
          <SvgText
            key={`label-${index}`}
            x={index * 60 + 20}
            y={220}
            fontSize="12"
            fill="black"
            textAnchor="middle"
          >
            {item.label}
          </SvgText>
        ))}
      </Svg>
    </View>
  );
};

export default ReportScreen;
