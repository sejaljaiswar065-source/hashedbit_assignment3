// Q7) Student average
// =====================
const students = [
  { name: "Raj", scores: [80, 60, 90] },
  { name: "sejal", scores: [70, 70, 50] },
  { name: "kajal", scores: [80, 70, 80] },
  { name: "yuvraj", scores: [90, 90, 80, 80] },
];

const avgResult = students.map(stu => {
  const avg = stu.scores.reduce((a,b)=>a+b,0) / stu.scores.length;
  return { name: stu.name, average: avg };
});
console.log("Q7:", avgResult);