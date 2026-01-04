// Q1) States filter
// =====================
const states = [
  "Andhra Pradesh", "Bihar", "Uttar Pradesh",
  "Odisha", "Tamil Nadu", "Kerala", "Punjab", "Assam"
];

const resultStates = states.filter(
  state => !["A","E","I","O","U"].includes(state[0])
);
console.log("Q1:", resultStates);