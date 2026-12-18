const students = [
  { id: 1, name: "สมชาย", score: 85 },
  { id: 2, name: "สมหญิง", score: 92 },
  { id: 3, name: "สมศักดิ์", score: 47 },
  { id: 4, name: "มานี", score: 68 },
];

students.forEach((s) => console.log(`- ${s.name}`));
const names = students.map((s) => s.name);
console.log("map:", names);

const passed = students.filter((s) => s.score >= 50);
console.log("filter:", passed.map((s) => s.name));
console.log("find:", students.find((s) => s.id === 2));
console.log("some:", students.some((s) => s.score < 50), "| every:", students.every((s) => s.score >= 50));
console.log("includes:", names.includes("มานี"), "สมชาย".includes("ชาย"));

const total = students.reduce((sum, s) => sum + s.score, 0);
console.log("reduce:", total, "| เฉลี่ย:", (total / students.length).toFixed(2));

const ranking = [...students].sort((a, b) => b.score - a.score);
console.log("sort:", ranking.map((s) => `${s.name}(${s.score})`).join(" > "));

const report = students
  .filter((s) => s.score >= 50)
  .map((s) => `${s.name} ผ่าน`)
  .join(", ");
console.log("chain:", report);