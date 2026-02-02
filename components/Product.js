// import { useDispatch } from '../react-redux';
import { useDispatch } from 'react-redux';
import { addCartItemQuantity } from '../store/slices/cartSlice';

export default function Product({ productId, title, rating, price, imageUrl }) {
  // console.log('productId:', productId);
  const dispatch = useDispatch();
  return (
    <div className='product'>
      <div className='product-image'>
        <img src={imageUrl} alt={title} />
      </div>
      <div className='title-container'>
        <h3>
          <a href='#'>{title}</a>
        </h3>
      </div>
      <div className='price-rating-container'>
        <p className='rating'>{+rating} ★ ★ ★ ★</p>
        <p className='price'>${price}</p>
      </div>
      <div className='cta-container'>
        <button
          onClick={() =>
            dispatch(
              addCartItemQuantity({
                productId,
              }),
            )
          }
        >
          Add to Cart
        </button>
        <button>Add to Wishlist</button>
      </div>
    </div>
  );
}
