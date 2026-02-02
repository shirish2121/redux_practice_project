import { createSelector, createSlice } from '@reduxjs/toolkit';
// import { produce } from 'immer';

//Action types
// const CART_ADD_ITEM = 'cart/addItem';
// const CART_REMOVE_ITEM = 'cart/removeItem';
// const CART_ITEM_INCREASE_QUANTITY = 'cart/increaseItemQuantity';
// const CART_ITEM_DECREASE_QUANTITY = 'cart/decreaseItemQuantity';

//Action Creators
// export function addCartItemQuantity(productData) {
//   return {
//     type: CART_ADD_ITEM,
//     payload: productData,
//   };
// }

// export function removeCartItemQuantity(productId) {
//   return {
//     type: CART_REMOVE_ITEM,
//     payload: { productId },
//   };
// }

// export function increaseCartItemQuantity(productId) {
//   return {
//     type: CART_ITEM_INCREASE_QUANTITY,
//     payload: { productId },
//   };
// }

// export function decreaseCartItemQuantity(productId) {
//   return {
//     type: CART_ITEM_DECREASE_QUANTITY,
//     payload: { productId },
//   };
// }

//Reducer
// export default function cartReducer(originalState = [], action) {
//   return produce(originalState, (state) => {
//     const existingItemIndex = state.findIndex(
//       (cartItem) => cartItem.productId === action.payload.productId,
//     );
//     switch (action.type) {
//       case CART_ADD_ITEM:
//         // return [...state, action.payload];
//         if (existingItemIndex !== -1) {
//           state[existingItemIndex].quantity += 1;
//           break;
//           // return state;
//         }
//         state.push({ ...action.payload, quantity: 1 });
//         break;
//       // return state;
//       // return [...state, { ...action.payload, quantity: 1 }];

//       // =============================================================================

//       case CART_REMOVE_ITEM:
//         state.splice(existingItemIndex, 1);
//         break;
//       // return state;
//       // return state.filter((item) => {
//       //   return item.productId !== action.payload.productId;
//       // });

//       // ================================================================================

//       case CART_ITEM_INCREASE_QUANTITY:
//         state[existingItemIndex].quantity += 1;
//         break;
//       // return state;
//       // return state.map((item) => {
//       //   if (item.productId === action.payload.productId) {
//       //     return { ...item, quantity: item.quantity + 1 };
//       //   }
//       //   return item;
//       // });

//       // ==============================================================================

//       case CART_ITEM_DECREASE_QUANTITY:
//         state[existingItemIndex].quantity -= 1;
//         if (state[existingItemIndex].quantity === 0) {
//           state.splice(existingItemIndex, 1);
//         }
//         break;
//       // return state;
//       // return state
//       //   .map((cartItem) => {
//       //     if (cartItem.productId === action.payload.productId) {
//       //       return { ...cartItem, quantity: cartItem.quantity - 1 };
//       //     }
//       //     return cartItem;
//       //   })
//       //   .filter((cartItem) => cartItem.quantity > 0);
//     }
//     return state;
//   });
// }

const findItemIndex = (state, action) => {
  return state.findIndex(
    (cartItem) => cartItem.productId === action.payload.productId,
  );
};

const slice = createSlice({
  name: 'cart',
  initialState: {
    loading: false,
    list: [],
    error: '',
  },
  reducers: {
    fetchCartItems(state) {
      state.loading = true;
    },
    fetchCartItemsError(state, action) {
      state.loading = false;
      state.error = action.payload || 'Something went wrong';
    },
    loadCartItems(state, action) {
      state.loading = false;
      state.list = action.payload.products;
    },
    addCartItemQuantity(state, action) {
      const existingItemIndex = findItemIndex(state.list, action);
      if (existingItemIndex !== -1) {
        state.list[existingItemIndex].quantity += 1;
      } else {
        state.list.push({ ...action.payload, quantity: 1 });
      }
    },
    removeCartItemQuantity(state, action) {
      const existingItemIndex = findItemIndex(state.list, action);
      state.list.splice(existingItemIndex, 1);
    },
    increaseCartItemQuantity(state, action) {
      const existingItemIndex = findItemIndex(state.list, action);
      state.list[existingItemIndex].quantity += 1;
    },
    decreaseCartItemQuantity(state, action) {
      const existingItemIndex = findItemIndex(state.list, action);
      state.list[existingItemIndex].quantity -= 1;
      if (state.list[existingItemIndex].quantity === 0) {
        state.list.splice(existingItemIndex, 1);
      }
    },
  },
});

const getCartItems = (products, cartItems) => {
  return cartItems.list
    .map(({ productId, quantity }) => {
      const cartProduct = products.list.find(
        (product) => product.id === productId,
      );
      console.log('cartProduct', cartProduct);
      return { ...cartProduct, quantity };
    })
    .filter(({ title }) => title);
};
// export const getAllCartItems = createSelector(
//   getCartItems,
//   (cartItem) => cartItem,
// );
const selectProducts = (state) => state.products;
const selectCartItems = (state) => state.cartItems;

export const getAllCartItems = createSelector(
  [selectProducts, selectCartItems],
  getCartItems,
);
export const getCartLoadingState = (state) => state.cartItems.loading;
export const getCartError = (state) => state.cartItems.error;

console.log(slice);
console.log('sliceActionFunction', slice.actions.addCartItemQuantity());

export const {
  addCartItemQuantity,
  removeCartItemQuantity,
  increaseCartItemQuantity,
  decreaseCartItemQuantity,
  loadCartItems,
  fetchCartItems,
  fetchCartItemsError,
} = slice.actions;

export default slice.reducer;
