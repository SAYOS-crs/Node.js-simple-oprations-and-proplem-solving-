// 1. Convert the string "123" to a number and add 7. (0.5 Grade)

//  solution
// const StringNumbers = '123'
// console.log(+StringNumbers+7);

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
// • Input Example: 0
// • Output Example: "Invalid"

//  solution
// const InputNumber = 0
// if (InputNumber == false) {
//     console.log('Invalid');

// }else{
//     console.log('Valid');

// }

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

//3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
// • Output Example:1, 3, 5, 7, 9

//  solution --
// const  numbers = 12

// for (let i = 0; i < numbers; i++) {
//     if (i % 2 === 0) {
//         continue;
//     }
//     console.log(i);

// }

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

//4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
// • Input Example: [1, 2, 3, 4, 5]
// • Output Example: [2,4]

//  solution --

// const Numbers = [1,2,3,4,5,6,7,8,9]

// const NumbersAfterFilter = Numbers.filter( num => num % 2 === 0 )

// console.log(NumbersAfterFilter);

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// • Input Example: [1, 2, 3], [4, 5, 6]
// • Output Example: [1, 2, 3, 4, 5, 6]

//  solution --

// const Numbers_1 = [0,1,2,3,4,5,6,7,8,9,10]
// const Numbers_2 = [11,12,13,14,15,16,17]

// const AllNumbers = [...Numbers_1,...Numbers_2]
// console.log(AllNumbers);

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
// • Input Example: 2
// • Output Example: “Monday”

//  solution --

// const DaysByNumbers = 3

// switch (DaysByNumbers) {

//         case 1:
//             console.log( 'SunDay' );
//         break;

//         case 2:
//             console.log( 'MonDay' );
//         break;

//         case 3:
//             console.log( 'tuesday' );
//         break;

//         case 4:
//             console.log( 'Wednesday' );
//         break;

//         case 5:
//             console.log( 'thursday' );
//         break;

//         case 6:
//             console.log( 'Friday' );
//         break;

//         case 7:
//             console.log( 'saturday' );
//         break;

//     default:
//         break;
// }

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 7. Create an array of strings and return their lengths using map method (0.5 Grade)
// • Input: ["a", "ab", "abc"]
// • Output Example: [1, 2, 3]

//  solution --

// const ArrayOfString = ['lorem-1' , 'lorem-2' ,'lorem-3' , 'lorem-4', 'lorem-5', 'lorem-6']

// ArrayOfString.map( (String , Index) => console.log(Index))

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”

//  solution --
// function Divisible(number) {

//     if (number % 3 == 0 && number % 5 == 0) {
//         console.log('Divisible by both');

//     }else if (number % 3 == 0){
//         console.log('Divisible by 3 ');
//     }else if (number % 5 == 0){
//         console.log('Divisible by 5 ');
//     }else{
//         console.log('odd ');
//     }

// }
// Divisible()

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
// • Input Example: 5
// • Output Example: 25

//  solution --

// const square = num => num * num
// console.log( square(2) );

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old'

//  solution --

// function destructures({name , age}) {
//     console.log(`${name} is ${age} years old`);
// }

// const person = {name: 'John', age: 25}

// destructures(person)

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
// • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15
//  solution --

// function num(...x) {

//     let element =0
//     for (let i = 0; i < x.length; i++) {
//         element += x[i]

//     }
//     return element

// }

// console.log(

//     num(1,2,3,4,10)
// );
// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
// • Output Example: “Success”
//  solution --

// function test(x) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (x != null) {
//         resolve("no x is not a null");
//       } else {
//         reject("its null");
//       }
//     }, 3000);
//   });
// }

// test("asdsd")
//   .then((gh) => {
//     console.log(gh);

//   })
//   .catch((error) => {
//     console.log(error);
//   });

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 13. Write a function to find the largest number in an array. (0.5 Grade)
// • Input Example: [1, 3, 7, 2, 4]
// • Output Example: 7
//  solution --

// function FindAnumber(...x) {
//   let element = 0;

//   for (let i = 1; i < x.length; i++) {
//     if (element < x[i]) {
//       element = x[i];
//     }
//   }
//   console.log(element);
// }

// FindAnumber(1, 2, 3, 4, 6, 8, 10, 156, 1, 2, 66, 55, 200, 190);

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)

// • Input Example: name: "John", age: 30}
// • Output Example: ["name", "age"]
//
// const Example = { name: "john", age: 30 };

// const test = (i) => {
//   return Object.keys(i);
// };

// console.log(test(Example));

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// • Input: "The quick brown fox"
// • Output: ["The", "quick", "brown", "fox"]

// function splitsFun(H) {
//   return H.split(" ");
// }
// console.log(splitsFun("The quick brown fox"));

// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

//
//
//
//
//
//
// 1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
//
// يتم استخدام for...of عند حاجه لعمل break او return او continue و يمكني استخدام بداخلها await و يمكن استخدام بدخالها string methods و بترحع Array جديده
// في forEach  لا يمكن عمل return و تستخدم لعمل  تعديل علي عناصر ال Array
//
// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//
//
// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)
//
//  يكون ان تعريف المتغير يصعد لاعلي الملف بدوووون قيمته اللتي تم انشاءه بها و يحدث مع var حيث يتم رفعها الي اعلي الملف بدون القيمه و يمكن استخدام هذا المتغير قبل سطر  تعريفه و يكون وقتها ب undefined وهيا تحتسب قيمه
// علي عكس let و const اذا تم استخدامهم قبل سطر تعريفهم يظهر خطأ
// و يكون لل function حاله خاصه حيث يتم رفع ال function لاعلي الملف ب المتغيرات التي في داخلها لاكن بدووون قيم

// console.log(x);
// var x = 10;
// -- undefined

// console.log(x);
// let x = 10;
// --Error

//
// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 3. What are the main differences between == and ===? (0.5 Grade)
// == for comparing values and return boolean value / === for comparing values and datatype and return boolean
//
// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//

// 4. Explain how try-catch works and why it is important in async operations. (0.5 Grade)
//  تعتمد   try-catch علي promisE return حيث اذا كان ال promes بيرجع resolve فهذا يعني ان ال Try ستوف تعمل و الاخري كذلك مع reject و يعتمد الresolve و ال reject علي حاله الطلب حيث اذا كان ال respons.ok === true فهذا يعني نجاح الطلب
// و يعتمد ال Async علي ذلك حيث ينتظر رد من promes اذا كان resolve او rejected و نستخدم await اذا كانت هنالك عناصر تعتمد علي عنصر promes
// -----------------------------------------------------------------------------------------------//
// -----------------------------------------------------------------------------------------------//
// 5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)

// type conversion >>> Explicit Conversion : وهوا التحويل اليدوي اللذي يتم عمله يدويا مثل
// const num = Number('15') / (+'15')
// const strin = string(15)
// const bool = Boolean(null)
//
// coercion >>> Implicit Conversion : و يعني التحويل التلقائي اللذي يتم بدون تدخل و يكون من ال js  و يحدث هذا عبر عده بأستخدام عناصر التحويل الضمني مثل == او + طرق مثل
//("15"+15)
//('15' + 'ss")
//([] == false)
