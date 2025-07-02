class Cart{
 cartItem;
 #localStorageKey;
 
 constructor(localStorageKey){
this.#localStorageKey = localStorageKey;
this.#loadFromStorage();
}

  #loadFromStorage () {
    this.cartItem = JSON.parse(localStorage.getItem(this.#localStorageKey));

    if (!this.cartItem) {
      this.cartItem = [
        {
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 2,
          deliveryOptionsId: '1'
        },
        {
          productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity: 1,
          deliveryOptionsId: '2'
        }
      ];
    }
  };

    saveToStorage(){
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItem));
  }
    addToCart(productId){
    let matchingItem;
    this.cartItem.forEach((item) => {
      if (productId === item.productId) {
        matchingItem = item;
      }
    });

    // Try to get the quantity selector element
    const quantityInput = document.querySelector(`.js-quantity-selector-${productId}`);
    // Use 1 as default if not found
    const quantityToAdd = quantityInput ? parseInt(quantityInput.value) : 1;

    if (matchingItem) {
      matchingItem.quantity += quantityToAdd;
    } else {
      this.cartItem.push({
        productId,
        quantity: quantityToAdd,
        deliveryOptionsId: '1'
      });
    }
    this.saveToStorage();
  }

  
  removeFromCart(productId) {
    const newCart = [];
    this.cartItem.forEach((cartItem) => {
      if (cartItem.productId !== productId) {
        newCart.push(cartItem);
      }
    });
    this.cartItem = newCart;
    this.saveToStorage();
  }
  calculateCartQuantity() {
    let cartQuantity = 0;
    this.cartItem.forEach((item) => {
      cartQuantity += item.quantity;
    });
    return cartQuantity;
  }
  updateQuantity(productId, newQuantity) {
    this.cartItem.forEach((item) => {
      if (item.productId === productId) {
        item.quantity = newQuantity;
      }
    });
    this.saveToStorage();
  }


   updateDeliveryOption(productId, deliveryOptionId) {
  let matchingItem;

  this.cartItem.forEach((item) => {
    if (productId === item.productId) {
      matchingItem = item;
    }
  })
  matchingItem.deliveryOptionsId = deliveryOptionId;
  this.saveToStorage();
}
}






const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');

console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart); 















