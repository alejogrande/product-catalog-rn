import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../domain/entities/Product';

interface CartItem extends Product { quantity: number }

const cartSlice = createSlice({
    name: 'cart',
    initialState: { items: [] as CartItem[] },
    reducers: {
        addItem: (state, action: PayloadAction<CartItem>) => {
            const product = action.payload;
            const existingItem = state.items.find(i => i.id === product.id);

            if (existingItem) {
                existingItem.quantity = existingItem.quantity + product.quantity;
            } else {
                state.items.push(product);
            }
        },
        decrementItem: (state, action: PayloadAction<number>) => {
            const existingItem = state.items.find(i => i.id === action.payload);
            
            if (!existingItem) return;
            if (existingItem.quantity > 1) {
                existingItem.quantity = existingItem.quantity - 1;
            } else {
                state.items = state.items.filter(item => item.id !== action.payload);
            }
        },
        removeItem: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter(item => item.id !== action.payload);
        }
    }
});

export const { addItem, removeItem, decrementItem } = cartSlice.actions;
export default cartSlice.reducer;