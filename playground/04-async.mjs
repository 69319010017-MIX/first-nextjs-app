const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

console.log("1. สั่งอาหาร");
setTimeout(() => console.log("3. อาหารมาส่ง (หลังผ่านไป 1 วินาที)"), 1000);
console.log("2. ระหว่างรอ ทำอย่างอื่นไปก่อน");

await wait(1500);

function checkScore(score) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (score >= 0 && score <= 100) {
        resolve(`คะแนน ${score} ถูกต้อง`);
      } else {
        reject(new Error(`คะแนน ${score} อยู่นอกช่วง 0-100`));
      }
    }, 500);
  });
}

async function main() {
  try {
    console.log(await checkScore(85));
    console.log(await checkScore(150));
    console.log("บรรทัดนี้จะไม่ถูกทำ เพราะบรรทัดก่อนหน้าเกิด Error");
  } catch (error) {
    console.log("จับข้อผิดพลาดได้:", error.message);
  } finally {
    console.log("ตรวจคะแนนเสร็จสิ้น (finally ทำเสมอ)");
  }
}
await main();

const response = await fetch("http://127.0.0.1:3000/api/hello");
console.log("สถานะ HTTP:", response.status);
const data = await response.json();
console.log("ข้อมูลที่ได้:", data);