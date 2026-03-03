//     // topic var variable redeclaration, update, and scope

// // block an peshan karem kek
// // redeclare am Marek
// // update am Marek\

// // var x = 10;
// // var x = 20;
// // x = 50;
// // console.log(x);

// // block an peshan am karem kek

// // if (true) {
// //     var a = 10;
// // }
// // console.log(a);




// // Topic let variable redeclaration, update, and scope

// // block an peshan karem kapak
// // redeclare am mafak
// // update am Marek

// // let x = 10;
// // // let x = 20; // error: Identifier 'x' has already been declared
// // x = 70; // update am Marek
// // console.log(x);


// // safer then var, because it does not allow redeclaration and has block scope. It helps prevent accidental variable overwriting and reduces the chances of bugs in the code.

// // if (true) {
// //     let a = 10;
// // }
// // console.log(a); // error: a is not defined




// // Topic const variable redeclaration, update, and scope

// // block an peshan karem kapak
// // redeclare am mafak
// // update am Marek

// // const x = 10;
// // // const x = 20; // error: Identifier 'x' has already been declared
// // // x = 70; // error: Assignment to constant variable.
// // console.log(x);

// // safer then var and let, because it does not allow redeclaration, does not allow updates, and has block scope. It is used for values that should not change throughout the program, providing a clear indication of immutability and helping to prevent accidental modifications.

// // const obj = { name: "asim", age: 20 };
// // obj.name = "abdul"; // allowed, because we are not reassigning the variable, but modifying the object it references
// // console.log(obj); // { name: "abdul", age: 20 }


// // Arithmatic Operators

// // +, -, *, /, %, **

// // console.log(50 % 20); // 10

// // Assignment Operators

// // =, +=, -=, *=, /=, %=, **=

// // var x = 10;
// // x += 5; // x = x + 5
// // console.log(x); // 15

// // Comparison Operators

// // ==, ===, !=, !==, >, <, >=, <=

// // console.log(10 === '10');


// // Logical Operators

// // arthoma side aak true masur tho result true marek 
// // true && true     // true
// // true && false    // false
// // false && true    // false
// // false && false   // false

// // // var age = prompt("Enter Your Age");
// // // alert (age);
// // // if (age >= 18 && age <= 30) {
// // //     console.log("Eligible");
// // // }

// // arthoma side ah thyan asit am true masak tho result true marek 
// // true || false   // true
// // false || true   // true
// // false || false  // false

// // var marks = prompt("Enter Your marks");
// // if (marks >= 50 || marks === 40) {
// //     console.log("Pass");
// // }

// // ! NOT operator
// // dana na karem aal ulta 
// // true ay false kek false ay true 

// // var islogin = false

// // if (!islogin){
// //     console.log("Please Login")
// // }

// // console.log(!true); //false
// // console.log(!false); //true

// // duoble !! NOT operator

// // console.log(!!true); //true

// // var username = prompt("");

// // if (!username) {
// //     console.log("User name required");
// // }

// // If Statement

// // var age = prompt("Enter Your Age.");

// // if (age >= 18) {
// //     console.log("You Have Accessed.");
// // }
// // else {
// //     console.log("You Have Denied.");
// // }

// // if

// // Condition check karta hai

// // ( )

// // Condition likhne ke liye

// // { }

// // Block of code (scope)

// // age >= 18

// // >= → Greater than or equal

// // Ye comparison operator hai

// // Result deta hai true ya false

// // Flow:

// // Agar condition true → first block chalega
// // Agar false → else chalega

// // else if Statement

// // var age = prompt("Enter Your Age");

// // if (age >= 14 && age <= 18)
// //     console.log("You Have Accessed.");
    
// // &&

// // AND operator
// // Dono condition true honi chahiye

// // Example:

// // age = 16

// // 16 >= 15 → true

// // 16 <= 17 → true

// // true && true → true

// // Nested IF (IF k andar IF)

// // var age = prompt ("Enter Your Age.");

// // if (age >= 18){
// //     console.log("You have accessed.");
    
// //     if (age >= 60){
// //         console.log("Can You able to do?");
// //     }
// //     else {
// //         console.log("You are able to do.");
// //     }
    
// // } else {
// //     console.log("You Have Denied.");
// // }

// // Yahan pe:

// // Pehle check: adult hai ya nahi

// // Phir check: senior hai ya nahi

// // Nested ka matlab:

// // Condition ke andar aur condition

// // var speed = prompt("Enter Your Speed.");

// // if (speed <= 30) {
// //     console.log("Too Slow.");
// // } 
// // else if (speed > 30 && speed <= 60){
// //     console.log("Safe Speeding.");
// // } 
// // else if (speed > 60 && speed <= 100){
// //     console.log("Speeding.");
// // } 
// // else {
// //     console.log("Dangerously Fast.");
// // }

// // var returnBook = prompt("Apne Books wapas karo jaldi harami");

// // if(returnBook === 0){
// //     console.log("Koi fine nahi");
// // } else if(returnBook >= 1 && returnBook <= 5){
// //     console.log("$1 ka fine lagaiga ==> $" , returnBook * 1);
// // } else if(returnBook >= 6 && returnBook <= 10){
// //     console.log("$2 ka fine lagaiga ==> $" , returnBook * 2);
// // } else {
// //     console.log("$5 ka fine lagaiga ==> $" , returnBook * 5);
// // }

// // var age = prompt("Tell me Your Age.")
// // var ticket = true;

// // if(ticket && age >= 18) {
// //     console.log("Welcome To Our Land.");
// // }
// // else {
// //     console.log("Get back later.");
// // }


// // var age = prompt("enter your age");
// // var custumerType = prompt ("enter your identity");

// // if (custumerType === "senior" && age >= 60){
// //     console.log("30% ka discount miljaiga");
// // }else if (custumerType === "student" && age >= 20 ) {
// //     console.log("bacha ha tu 20% discount lelo");
    
// // } else {
// //     console.log("lena ha to lolo warna bar me jao");
// // }

// var age = prompt("enter your age");
// var country = prompt ("enter your country");
// var ban = false

// if (age >= 18 && age <= 35 && (country === "palistan" || country === "fitna tul hindustan") && !ban){
//     console.log("eligible");
// } else {
//     console.log("not eligable");
// }
