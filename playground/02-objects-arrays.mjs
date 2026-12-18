const student = {
  id: 1,
  name: "สมชาย",
  score: 85,
  contact: { email: "somchai@example.com" },
};
console.log(student.name, student["score"], student.contact.email);

const scores = [85, 92, 47];
console.log("ตัวแรก:", scores[0], "| จำนวน:", scores.length);

const { name, score } = student;
const [first, second] = scores;
console.log(name, score, first, second);

const moreScores = [...scores, 70];
const updated = { ...student, score: 90 };
console.log("Array เดิม:", scores, "| Array ใหม่:", moreScores);
console.log("คะแนนเดิม:", student.score, "| คะแนนใหม่:", updated.score);

const { id, ...withoutId } = student;
console.log("id:", id, "| ส่วนที่เหลือ:", withoutId);
const countItems = (...items) => items.length;
console.log("จำนวนที่ส่งมา:", countItems("ก", "ข", "ค"));

console.log(student.address?.city);
console.log(student.nickname ?? "ไม่มีชื่อเล่น");

const json = JSON.stringify(student);
console.log(json);
console.log(JSON.parse(json).contact.email);