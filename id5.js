// Q5) Replace wrong word
// =====================
function correctfn(sentence, wrong, correct) {
  return sentence.replace(wrong, correct);
}
console.log("Q5:", correctfn("I love JvaaaScript", "JvaaaScript", "JavaScript"));