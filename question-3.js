// ** ข้อนี้อ่านโจทย์ไม่แตกมาก ข้อข้ามไปข้อ 4 ก่อน **

/* โจทย์
- ให้เขียนโปรแกรมดังนี้
    - ดึงข้อมูล User จาก Server ชื่อ `Jsonplaceholder` ด้วย Built-in `fetch` Function
    - ให้แปลงข้อมูลที่ได้จาก Server ให้อยู่ในรูปแบบ Array ของชื่อที่มีความยาวตัวอักษรมากกว่า 17 ตัวอักษร ใช้ Built-in Array Function (Map, Filter หรือ Reduce) เช่น
    - หลังจากการแปลงข้อมูล ผลลัพธ์ควรจะแสดงบนหน้าจอแบบนี้
    [ 'Mrs. Dennis Schulist', 'Nicholas Runolfsdottir V', 'Clementina DuBuque' ]
*/

/* ตัวอย่าง async function ดึงข้อมูลจาก

async function getProducts() {
    try {
      const response = await fetch(
        'https://dummyjson.com/products'
      );
  
      const data = await response.json(); // แปลงข้อมูล JSON ที่ได้รับจาก API ให้เป็น JavaScript Object เพื่อให้สามารถนำไปใช้งานต่อได้
  
      console.log(data);
    } catch (error) {
      console.log('Something went wrong:', error.message);
    }
  }
  
  getProducts();

*/

// เริ่มเขียนโค้ดตรงนี้

async function getUsers() {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/users'
        ); // ดึงข้อมูลจาก Server ชื่อ Jsonplaceholder

        const data = await response.json(); // แปลงข้อมูล JSON 
        
        const filterUsers = data.filter(user => user.name.length > 17); // กรองข้อมูลชื่อที่มีตัวอักษรมากกว่า 17 ตัว
        
        const userNames = filterUsers.map((user) => user.name); // แปลงข้อมูลชื่อ

        
        console.log(userNames); // อย่างลืม catch (error) ด้วย
    } catch (error){
        console.log('Something went wrong:', error.message);
    }
}

getUsers(); // เรียกใช้ตัว function

