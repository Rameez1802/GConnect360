import React from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const TabPill = ({ focused, icon, label }) => {
  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: focused ? '#EAF0FF' : 'transparent',
        borderRadius: 16,
        height:60,
        width:80,
        
      }}
    >
      <Icon
        name={icon}
        size={22}
        color={focused ? '#155DA4' : 'gray'}
      />

      <Text
        style={{
          marginTop: 4,
          fontSize: 12,
          fontWeight: '600',
          color: focused ? '#155DA4' : 'gray',
        }}
      >
        {label}
      </Text>
    </View>
  );
};

export default TabPill;
