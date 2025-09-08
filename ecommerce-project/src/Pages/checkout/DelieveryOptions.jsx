import React from "react";
import dayjs from "dayjs";

function DelieveryOptions({ deliveryOptions, cartItem }) {
  return (
    <div>
      <div className="delivery-options">
        <div className="delivery-options-title">Choose a delivery option:</div>
        {deliveryOptions.map((deliveryOption) => {
          let priceString = "Free Shipping";
          if (deliveryOption.priceCents > 0) {
            priceString = `${deliveryOption.priceCents}$`;
          }

          return (
            <div key={deliveryOption.id} className="delivery-option">
              <input
                type="radio"
                checked={deliveryOption.id === cartItem.deliveryOptionId}
                className="delivery-option-input"
                name={`delivery-option-${cartItem.productId}`}
              />
              <div>
                <div className="delivery-option-date">
                  {dayjs(deliveryOption.estimatedDelieveryTimeMs).format(
                    "dddd, MMMM D"
                  )}
                </div>
                <div className="delivery-option-price">{priceString}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DelieveryOptions;
