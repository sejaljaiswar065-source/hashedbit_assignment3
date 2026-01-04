// Q4) Count vowels & consonants
// =====================
let text = "JavaScript is a very powerful language";
let vowels = 0, consonants = 0;

for (let ch of text.toLowerCase()) {
  if ("aeiou".includes(ch)) vowels++;
  else if (ch >= "a" && ch <= "z") consonants++;
}
console.log("Q4: Vowels =", vowels, "Consonants =", consonants);