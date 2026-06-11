// let ob = {
//     name : "Devansh",
//     age : 22,
//     "gender" : "Male"
// }
// ob.school = "CA";
// ob.age = 21;
// // console.log(ob);
// delete ob.school
// // console.log(ob);
// let a = Object.keys(ob).length;
// let b = Object.keys(ob);
// let c = b.includes("age")
// let d = Object.values(ob);

// // console.log(a);
// // console.log(c);
// // console.log(b);
// console.log(d);

// let ObjFunc = function(obj){
//     // console.log(obj);
//     let aa = Object.entries(obj)
//     console.log(aa);
    
// }
// // ObjFunc(ob)
// // console.log();
// ----------------------------------------------------------------------------------
let NumObj = {
    num1 : 20,
    num2 : "50",
    num3 : 30
}
let valuess = Object.values(NumObj)
console.log(valuess);
let total = 0;
for(let i = 0; i<valuess.length; i++){
    total += Number(valuess[i])
}
let arr = [0]
for(let i = 0; i<valuess.length; i++){
    arr.push(Number(valuess[i]))
}
let highh = Math.max(...arr);
console.log(`Total : ${total}`);
console.log(`Largest : ${highh}`);

