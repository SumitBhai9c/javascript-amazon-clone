import { loadProductFetch, loadProducts } from "../data/products.js";
import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
// import '../data/backend-practice.js';
async function loadpage(){
  try {
    // throw 'error';
    await loadProductFetch();
  } catch (error) {
     console.log('unexpected error please try again later');
  }
  renderOrderSummary();
  renderPaymentSummary(); 
}
loadpage();
  
  
/*
Promise.all([
  loadProductFetch()
]).then(() => {
  renderOrderSummary();
  renderPaymentSummary();
});
*/
/*
new Promise((resolve) => {
  console.log("Loading products...");
  loadProducts(() => {
    console.log("Products loaded successfully.");
    resolve("value1");
  });
}).then((value)=>{
  console.log(value);
  renderOrderSummary();
  renderPaymentSummary();
});

*/


