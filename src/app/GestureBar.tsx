import React from 'react';
import { View } from '../components/rn';

export const GestureBar: React.FC = () => {
  return (
    <View
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '20px',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
        pointerEvents: 'none',
        userSelect: 'none',
      }}
      accessibilityLabel="Android system gesture bar"
    >
      <View
        style={{
          width: '124px',
          height: '4px',
          borderRadius: '9999px',
          backgroundColor: 'rgba(19, 28, 40, 0.4)',
        }}
      />
    </View>
  );
};
