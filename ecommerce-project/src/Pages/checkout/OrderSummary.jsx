import React from 'react'
import dayjs from 'dayjs';
// import { formatMoney } from '../../utils/Money';
import DelieveryOptions from './DelieveryOptions';
import CartItemDetails from './CartItemDetails';
function OrderSummary({deliveryOptions, cart}) {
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
      
                          <CartItemDetails cartItem={cartItem} deliveryOptions={deliveryOptions} />
      
                            <DelieveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} />
                          </div>
                        </div>
                      );
                    })}
                </div>
    </div>
  )
}

export default OrderSummary
