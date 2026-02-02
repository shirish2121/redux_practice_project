import React from 'react';
import { useSelector } from '../react-redux';
import { useSelector } from 'react-redux';
import Product from '../components/Product';
import {
  getAllProducts,
  getProductError,
  getProductLoadingState,
} from '../store/slices/productSlice';

export default function Home() {
  const productsList = useSelector(getAllProducts);
  const isLoading = useSelector(getProductLoadingState);
  const error = useSelector(getProductError);
  // console.log('productlist', productsList);
  return isLoading ? (
    <h1 style={{ textAlign: 'center' }}>Loading...</h1>
  ) : error ? (
    <h2 style={{ textAlign: 'center' }}>{error}</h2>
  ) : (
    <div className='products-container'>
      {productsList.map(({ id, title, rating, price, image }) => {
        return (
          <Product
            productId={id}
            key={id}
            title={title}
            rating={rating.rate}
            price={price}
            imageUrl={image}
          />
        );
      })}
    </div>
  );
}
