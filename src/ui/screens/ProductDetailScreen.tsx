import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useDispatch } from 'react-redux';
import { addItem } from '../../data/stores/cartSlice';


type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export const ProductDetailScreen = ({ route }: Props) => {
  const { product } = route.params;
  const dispatch = useDispatch();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{product.title}</Text>
      <Text>{product.description}</Text>
      <Button 
        title="Agregar al Carrito" 
        onPress={() => dispatch(addItem(product))} 
      />
    </View>
  );
};