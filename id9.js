// Q9) Word count
// =====================
function countWords(para) {
  return para.trim().split(/\s+/).length;
}
console.log("Q9:", countWords("dance is very easy to learn"));