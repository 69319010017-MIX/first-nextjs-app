interface Student {
  name: string;
  score: number;
}

// ตั้งใจใส่คะแนนเป็นข้อความ "85" เพื่อดูว่าเครื่องมือแต่ละตัวทำอย่างไร
const student: Student = { name: "สมชาย", score: 85 };

console.log("คะแนนบวกโบนัส 5 คะแนน =", student.score + 5);

export {};