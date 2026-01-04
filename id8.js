// Q8) Repeated digit sum
// =====================
function singleDigitSum(num) {
  while (num > 9) {
    num = num.toString().split("").reduce((a,b)=>a+Number(b),0);
  }
  return num;
}
console.log("Q8:", singleDigitSum(456));