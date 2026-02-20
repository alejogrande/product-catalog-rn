import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button } from 'react-native'; // Importamos Button para el header
import { HomeScreen } from '../screens/HomeScreen';
import { ProductDetailScreen } from '../screens/ProductDetailScreen';
import { CartScreen } from '../screens/CartScreen';
import { Product } from '../../domain/entities/Product';
import { CartIcon } from '../components/CartIcon';

export type RootStackParamList = {
    Home: undefined;
    Detail: { product: Product };
    Cart: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => (
    <Stack.Navigator
        screenOptions={{
            headerStyle: { backgroundColor: '#f8f8f8' },
            headerTitleStyle: { fontWeight: 'bold' },
            headerRight: () => <CartIcon />,
        }}
    >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Catálogo' }} />
        <Stack.Screen name="Detail" component={ProductDetailScreen} options={{ title: 'Detalle' }} />
        <Stack.Screen
            name="Cart"
            component={CartScreen}
            options={{
                title: 'Mi Carrito',
                headerRight: undefined
            }}
        />
    </Stack.Navigator>
);