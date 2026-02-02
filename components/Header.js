import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import CartIcon from '../assets/cart-icon.svg';
// import { useDispatch, useSelector } from '../react-redux';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts,
  fetchProductsError,
  updateAllProducts,
} from '../store/slices/productSlice';
import { productsList } from '../store/productsList';
import {
  fetchCartItems,
  fetchCartItemsError,
  loadCartItems,
} from '../store/slices/cartSlice';

export default function Header() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        dispatch(updateAllProducts(data));
      })
      .catch((error) => {
        dispatch(fetchProductsError());
      });

    dispatch(fetchCartItems());
    fetch('https://fakestoreapi.com/carts/1')
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        dispatch(loadCartItems(data));
      })
      .catch((error) => {
        console.log(error);
        dispatch(fetchCartItemsError());
      });
  }, []);
  const cartItems = useSelector((state) => state.cartItems.list);
  const totalCartCount = cartItems.reduce((accumulator, currentValue) => {
    return currentValue.quantity + accumulator;
  }, 0);
  console.log('my cart items :', totalCartCount);
  return (
    <header>
      <div className='header-contents'>
        <h1>
          <Link to='/'>Shopee</Link>
        </h1>
        <Link className='cart-icon' to='/cart'>
          <img src={CartIcon} alt='cart-icon' />
          <div className='cart-items-count'>{totalCartCount}</div>
        </Link>
      </div>
    </header>
  );
}
