const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

/* โจทย์
สมมุติว่ามี Variable students ที่บรรจุ Array ของ Object ที่เก็บข้อมูลนักเรียนที่มีชื่อและคะแนน ตามตัวอย่างด้านล่าง
- ให้เขียนโปรแกรมโดยใช้ Built-in Array Function ทำกระบวนการต่อไปนี้
    1. ให้กรองข้อมูลนักเรียนที่มีคะแนนมากกว่า 50
    2. ให้เพิ่มคะแนนนักเรียนแต่ละคนที่ผ่านการกรองในข้อหนึ่ง 10%
    3. ให้หาผลรวมของคะแนนทั้งหมดจากข้อ 2
    4. ให้นำคะแนนที่รวมแล้ว มาแสดงบนหน้าจอ Console ในรูปแบบ
    `"Total score is <ค่าของคะแนนที่รวมแล้ว>"` (ห้าม Hard-Code ค่าเข้าไปใน String โดยตรง)
*/

// เริ่มเขียนโค้ดตรงนี้

// 1. ให้กรองข้อมูลนักเรียนที่มีคะแนนมากกว่า 50 
// ใช้เหมือนข้อที่แล้ว ก็คือใช้ filter() ในการกรองก่อนว่า มีคนไหนที่มีคะแนนมากกว่า 50 บ้าง (ต้องได้ 3 คน)

const highScoreStudents = students.filter(student => student.score > 50);
//console.log(highScoreStudents);

// 2. ให้เพิ่มคะแนนนักเรียนแต่ละคนที่ผ่านการกรองในข้อหนึ่ง 10%
// เพิ่มคะแนน 10% คำนวณจาก คะแนนที่กรองมา คูณด้วย 1.1
// 55 => 60.5, 68 => 74.8, 91 => 100.1
// ต้องการเปลี่ยนข้อมูลใน Array จะต้องใช้ map()

const upScoreStudent = highScoreStudents.map((student) => student.score * 1.1);
//console.log(upScoreStudent);

// 3. ให้หาผลรวมของคะแนนทั้งหมดจากข้อ 2
// รวมคะแนน 60.5 + 74.8 + 100.1 = 235.4
// ต้องรวมโดยการใช้ reduce()

const totalScore = upScoreStudent.reduce((sum, score) => sum + score, 0);
//console.log(totalScore);

// 4. แสดงผลตะแนนที่รวมแล้ว

console.log(`Total score is ${totalScore}`);

