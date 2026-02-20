import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../domain/entities/Product';

interface CartItem extends Product { quantity: number }

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] as CartItem[] },
  reducers: {
    addItem: (state, action: PayloadAction<Product>) => {
      const existing = state.items.find(i => i.id === action.payload.id);
      existing ? existing.quantity++ : state.items.push({ ...action.payload, quantity: 1 });
    },
    removeItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    }
  }
});

export const { addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;