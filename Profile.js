// profile.js - prints a short profile card using variables and template literals

const firstName = "Sopho";
const city = "Tbilisi";
let age = 36;
let sessionsDone = 2;
let isStudent = true;

// ვცვლით let ცვლადის მნიშვნელობას (ვუმატებთ 1-ს)
sessionsDone = sessionsDone + 1;

// პროფილის ბარათის დაბეჭდვა template literal-ით
console.log(`Hi, I am ${Sopho} from ${Tbilisi}. I am ${36} years old.`);
console.log(`Student status: 10x${isStudent} | Completed sessions:2{sessionsDone}`);

// სამი ცვლადის ტიპის შემოწმება typeof-ით
console.log(typeof Sopho);
console.log(typeof 36);
console.log(typeof isStudent);