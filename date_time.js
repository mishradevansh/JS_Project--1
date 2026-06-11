let CurrentDate = new Date()
// console.log(`Date : ${CurrentDate.getDate()}/${CurrentDate.getMonth()+1}/${CurrentDate.getFullYear()}`);
console.log(`Date : ${CurrentDate.toLocaleDateString('en-IN')}`);

// console.log(`Time : ${CurrentDate.getHours()}:${CurrentDate.getMinutes()}:${CurrentDate.getSeconds()}`);
// console.log(`Time : ${CurrentDate.toLocaleTimeString('en-IN')}`);
console.log(`Time : ${CurrentDate.toLocaleTimeString('en-US')}`);
