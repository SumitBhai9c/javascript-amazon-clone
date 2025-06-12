export const cart=[];
export function addToCart(productId) {
  let matchingItem;
  let quantity;
  cart.forEach((item) => {
    if (productId === item.productId) {
      matchingItem = item;
    }
  })
  if (matchingItem) {
    matchingItem.quantity += parseInt(document.querySelector(`.js-quantity-selector-${productId}`).value);
  }
  else {
    cart.push({
      productId,
      quantity: parseInt(document.querySelector(`.js-quantity-selector-${productId}`).value)

    })
  }
}