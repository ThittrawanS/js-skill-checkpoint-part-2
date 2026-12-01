// โจทย์ให้ Debugging

const alphaTech = [
    { name: 'Alice', age: 23, department: 'Engineering' },
    { name: 'Bob', age: 19, department: 'Design' }
  ];
  
  const betaSoft = [
    { name: 'Charlie', age: 28, department: 'Engineering' },
    { name: 'David', age: 17, department: 'Support' }
  ];
  
  const gammaDev = [
    { name: 'Eve', age: 25, department: 'Marketing' },
    { name: 'Faythe', age: 18, department: 'Engineering' },
    { name: 'Grace', age: 20, department: 'Engineering' }
  ];
  
// ต้องรวมข้อมูลทั้ง 3 บริษัท แต่ตอนนี้มีแค่ 2 บริษัท (alphaTech, betaSoft)
const alphaTechWithCompany = alphaTech.map(employee => ({
  ...employee,
  company: "alphaTech"
}));

const betaSoftWithCompany = betaSoft.map(employee => ({
  ...employee,
  company: "betaSoft"
}));

// เพิ่มข้อมูลของ company ลงไปใน gammaDev
const gammaDevWithCompany = gammaDev.map(employee => ({
  ...employee,
  company: "gammaDev"
}));
//console.log(gammaDevtWithCompany);

// รวมข้อมูลทั้ง 3 บริษัท (ตอนแรกมีแค่ 2 ต้องเพิ่มเป็น 3)
const allEmployees = [...alphaTechWithCompany, ...betaSoftWithCompany, ...gammaDevWithCompany];
//console.log(allEmployees);

const result = allEmployees.filter((employee) => {
  return employee.department === 'Engineering' && employee.age >= 20; // สะกดผิดจาก Enginring ต้องเป็น Engineering
}).map((employee) => {
  return {
    name: employee.name,
    company: employee.company // company: '' => ยังไม่ได้ระบุตัว company 
  };
});

console.log(result);
// [
//     { name: 'Alice', company: 'alphaTech' },
//     { name: 'Charlie', company: 'betaSoft' },
//     { name: 'Grace', company: 'gammaDev' }
// ]
  

