import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../data/stores/store';
import { useNavigation } from '@react-navigation/native';

export const CartIcon = () => {
  const navigation = useNavigation<any>();
  const items = useSelector((state: RootState) => state.cart.items);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={styles.container}>
      <Text style={styles.icon}>🛒</Text>
      {totalItems > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{totalItems}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10, 
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
  },
  icon: { fontSize: 24 },
  badge: {
    position: 'absolute',
    right: 2, 
    top: 2,
    backgroundColor: 'red',
    borderRadius: 10,
    minWidth: 20, 
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4, 
  },
  badgeText: { 
    color: 'white', 
    fontSize: 11, 
    fontWeight: 'bold' 
  },
});