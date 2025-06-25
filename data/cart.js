export let cart;
loadFromStorage();
export function loadFromStorage(){
cart=JSON.parse(localStorage.getItem('cart'));
  
  if(!cart){
    cart=[
  {productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
  quantity:2,
  deliveryOptionsId:'1'
},
  {
    productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity:1,
    deliveryOptionsId:'2'
  }
];
  }
}

function saveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
}
export function addToCart(productId) {
  let matchingItem;
  cart.forEach((item) => {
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
    cart.push({
      productId,
      quantity: quantityToAdd,
      deliveryOptionsId: '1'
    });
  }
  saveToStorage();
}

export function removeFromCart(productId){
const newCart=[];
cart.forEach((cartItem)=>{
  if(cartItem.productId!==productId){
    newCart.push(cartItem);
  }
})
cart=newCart;
saveToStorage();
}


 export function calculateCartQuantity(){
  let cartQuantity=0 ;
  cart.forEach((item) => {
    cartQuantity += item.quantity;
  })
return cartQuantity;
}

export function updateQuantity(productId,newQuantity){

  cart.forEach((item)=>{
 if(item.productId===productId){
      item.quantity=newQuantity;
    }
  })
   
  saveToStorage();
}

export function updateDeliveryOption(productId,deliveryOptionId){
  let matchingItem;

  cart.forEach((item) => {
    if (productId === item.productId) {
      matchingItem = item;
    }
  }) 
  matchingItem.deliveryOptionsId=deliveryOptionId;
  saveToStorage();
}