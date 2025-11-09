import React from 'react'
import dayjs from 'dayjs';
import axios from 'axios';
// import { FormatMoney } from '../../utils/Money';
import { FormatMoney } from '../../utils/Money';
import DelieveryOptions from './DelieveryOptions';
// import CartItemDetails from './CartItemDetails';
function OrderSummary({deliveryOptions, cart , loadCart}) {
  return (
    <div>
       <div className="order-summary">
                  {deliveryOptions.length > 0 &&
                    cart.map((cartItem) => {
                      const selecteddelieveryOption = deliveryOptions.find(
                        (deliveryOption) => {
                          return deliveryOption.id === cartItem.deliveryOptionId;
                        }
                      );
                       const deleteCartItem = async () => {
          await axios.delete(`/api/cart-items/${cartItem.productId}`);
          await loadCart();
        };
                      return (
                        <div key={cartItem.productId} className="cart-item-container">
                          <div className="delivery-date">
                            Delivery date:
                            {dayjs(
                              selecteddelieveryOption.estimatedDelieveryTimeMs
                            ).format("dddd, MMMM D")}
                          </div>
      
                          <div className="cart-item-details-grid">
                            <img
                              className="product-image"
                              src={cartItem.product.image}
                            />
      
                         <div className="cart-item-details">
                <div className="product-name">
                  {cartItem.product.name}
                </div>
                <div className="product-price">
                  {FormatMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                  <span>
                    Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                  </span>
                  <span className="update-quantity-link link-primary">
                    Update
                  </span>
                  <span className="delete-quantity-link link-primary"
                    onClick={deleteCartItem}>
                    Delete
                  </span>
                </div>
              </div>

              <DelieveryOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />
                          </div>
                        </div>
                      );
                    })}
                </div>
    </div>
  )
}

export default OrderSummary
