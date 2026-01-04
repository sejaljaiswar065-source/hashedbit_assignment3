// Q11) Average from object
// =====================
const data = {
  sejal: { subject1:40, subject2:65, subject3:87, subject4:97, subject5:57 },
  raj: { subject1:54, subject2:66, subject3:89, subject4:90, subject5:74 },
  kajal: { subject1:50, subject2:55, subject3:78, subject4:73, subject5:79 }
};

let output = {};
for (let key in data) {
  let marks = Object.values(data[key]);
  let avg = marks.reduce((a,b)=>a+b,0) / marks.length;
  output[key] = { average: avg };
}
console.log("Q11:", output);
