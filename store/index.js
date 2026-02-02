// import { createStore } from 'redux';
import cartReducer, {
  addCartItemQuantity,
  removeCartItemQuantity,
  increaseCartItemQuantity,
} from './slices/cartSlice';
import wishListReducer, {
  addWishlistItem,
  removeWishlistItem,
} from './slices/wishListSlice';
import productreducer from './slices/productSlice';
import { combineReducers } from 'redux';
import { produce } from 'immer';
import { configureStore } from '@reduxjs/toolkit';
import { apiMiddleware } from './middleware/api';

// const reducer = combineReducers({
//   products: productreducer,
//   cartItems: cartReducer,
//   wishList: wishListReducer,
// });
// import { myCreateStore } from './my-redux';
// import { productsList } from './productsList';

// console.dir(createStore);

// const initialState = {
//   post: 1,
//   name: 'shirish',
// };

// const initialState = {
//   products: productsList,
//   cartItems: [],
//   wishList: [],
// };

// const CART_ADD_ITEM = 'cart/addItem';
// const CART_REMOVE_ITEM = 'cart/removeItem';
// const CART_ITEM_INCREASE_QUANTITY = 'cart/increaseItemQuantity';

// const WISHLIST_ADD_ITEM = 'wishList/addItem';
// const WISHLIST_REMOVE_ITEM = 'wishList/removeItem';

// function reducer(state = initialState, action) {
//   // if (action.type === 'post/increment') {
//   //   return { ...state, post: state.post + 1 };
//   // } else if (action.type === 'post/decrement') {
//   //   return { ...state, post: state.post - 1 };
//   // } else if (action.type === 'post/incrementBy') {
//   //   return { ...state, post: state.post + action.payload };
//   // } else if (action.type === 'post/decrementBy') {
//   //   return { ...state, post: state.post - action.payload };
//   // }
//   // return state;
//   switch (action.type) {
//     case CART_ADD_ITEM:
//       return { ...state, cartItems: [...state.cartItems, action.payload] };
//     case CART_REMOVE_ITEM:
//       return {
//         ...state,
//         cartItems: state.cartItems.filter((item) => {
//           return item.productId !== action.payload.productId;
//         }),
//       };
//     case CART_ITEM_INCREASE_QUANTITY:
//       return {
//         ...state,
//         cartItems: state.cartItems.map((item) => {
//           if (item.productId === action.payload.productId) {
//             return { ...item, quantity: item.quantity + 1 };
//           }
//           return item;
//         }),
//       };

//     case WISHLIST_ADD_ITEM:
//       return { ...state, wishList: [...state.wishList, action.payload] };

//     case WISHLIST_REMOVE_ITEM:
//       return {
//         ...state,
//         wishList: state.wishList.filter((item) => {
//           return action.payload.productId !== item.productId;
//         }),
//       };
//     default:
//       return state;
//   }
//   console.log(action);
//   return state;
// }

export const store = configureStore({
  reducer: {
    products: productreducer,
    cartItems: cartReducer,
    wishList: wishListReducer,
  },
  middleware: () => [apiMiddleware],
});

// export const store = createStore(
//   reducer,
//   window.__REDUX_DEVTOOLS_EXTENSION__?.(),
// );
// console.log(store);
// console.log(store.getState());

// store.dispatch({
//   type: CART_ADD_ITEM,
//   payload: { productId: 1, quantity: 1 },
// });
// store.dispatch(addCartItemQuantity(1, 1));
// store.dispatch({
//   type: CART_ADD_ITEM,
//   payload: { productId: 12, quantity: 1 },
// });
// store.dispatch(addCartItemQuantity(12, 1));
// store.dispatch({
//   type: CART_ADD_ITEM,
//   payload: { productId: 15, quantity: 1 },
// });
// store.dispatch(addCartItemQuantity(15, 1));
// store.dispatch({
//   type: CART_ADD_ITEM,
//   payload: { productId: 6, quantity: 1 },
// });
// store.dispatch(addCartItemQuantity(6, 1));
// store.dispatch({
//   type: CART_REMOVE_ITEM,
//   payload: { productId: 6 },
// });
// store.dispatch(removeCartItemQuantity(6));
// store.dispatch({
//   type: CART_ITEM_INCREASE_QUANTITY,
//   payload: { productId: 12 },
// });
// store.dispatch(increaseCartItemQuantity(12));

// store.dispatch({
//   type: WISHLIST_ADD_ITEM,
//   payload: { productId: 1 },
// });
// store.dispatch(addWishlistItem(1));
// store.dispatch({
//   type: WISHLIST_ADD_ITEM,
//   payload: { productId: 15 },
// });
// store.dispatch(addWishlistItem(15));
// store.dispatch({
//   type: WISHLIST_REMOVE_ITEM,
//   payload: { productId: 1 },
// });
// store.dispatch(removeWishlistItem(1));

console.log(addCartItemQuantity(1, 1));
// const myStore = myCreateStore(reducer);

// console.log(store);
// console.log('myStore: ', myStore);
// console.log(myStore.getState());
// store.subscribe(() => {
//   console.log(store.getState());
// });

// const unsubscribe = myStore.subscribe(() => {
//   console.log(myStore.getState());
// });

// store.dispatch({ type: 'post/incrementBy', payload: 10 });
// store.dispatch({ type: 'post/decrementBy', payload: 1 });
// myStore.dispatch({ type: 'post/increment' });
// unsubscribe();
// myStore.dispatch({ type: 'post/decrement' });
// myStore.dispatch({ type: 'post/incrementBy', payload: 10 });
// myStore.dispatch({ type: 'post/decrementBy', payload: 1 });

// const users = [
//   {
//     name: 'shirish',
//     age: 27,
//   },
//   {
//     name: 'ram',
//     age: 22,
//   },
//   {
//     name: 'shyam',
//     age: 29,
//   },
// ];

// const newUsers = produce(users, (users) => {
//   users[1].age = 40;
// });

// console.log(users);
// console.log(newUsers);
