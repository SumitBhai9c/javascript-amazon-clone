import { formatCurrency } from "../../javascript/utils/money.js";
console.log("test suits: formate currency");
if(formatCurrency(2095)==='20.95'){
  console.log("test passed");
}
else{
  console.log("Test Not Passed");
}

if(formatCurrency(2000.5)==='20.01'){
  console.log("test passed");
}
else{
  console.log("Test Not Passed");
}
if(formatCurrency(2000.4)==='20.00'){
  console.log("test passed");
}
else{
  console.log("Test Not Passed");
}