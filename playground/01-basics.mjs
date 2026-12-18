const studentName = "สมชาย ใจดี";
let score = 72;
score = score + 5;
console.log("ชื่อ:", studentName, "| คะแนน:", score);
console.log(typeof studentName, typeof score, typeof true, typeof undefined);

const message = `นักศึกษา ${studentName} ได้คะแนน ${score} คะแนน`;
console.log(message);

const input = "45";
console.log("ไม่แปลง:", input + 5, "| แปลงแล้ว:", Number(input) + 5);

if (score >= 80) {
  console.log("ผลการเรียน: ดีมาก");
} else if (score >= 50) {
  console.log("ผลการเรียน: ผ่าน");
} else {
  console.log("ผลการเรียน: ไม่ผ่าน");
}

const status = score >= 50 ? "ผ่าน ✅" : "ไม่ผ่าน ❌";
console.log("สถานะ:", status);
console.log('"5" == 5 :', "5" == 5, '| "5" === 5 :', "5" === 5);

const add = (a, b) => a + b;
const greet = (name = "ผู้เยี่ยมชม") => `สวัสดี ${name}`;
console.log(add(2, 3), "|", greet(), "|", greet("สมหญิง"));

const subjects = ["HTML", "CSS", "JavaScript"];
for (const subject of subjects) {
  console.log("กำลังเรียน:", subject);
}