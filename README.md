// profile.js - my profile card

const firstName = "Sopho";
const city = "Tbilisi";
let age = 36;
let sessionsDone = 2;
const isStudent = true;

// ვცვლით ერთ-ერთ let ცვლადს (ვუმატებთ 1-ს)
sessionsDone = sessionsDone + 1;

// ვბეჭდავთ პროფილის ბარათს template literal-ებით
console.log(`Hi, I am ${firstName} from ${city}.`);
console.log(`I am ${age} years old and I have completed ${sessionsDone} sessions.`);
console.log(`Student status: ${isStudent}`);

// ვბეჭდავთ სამი ცვლადის ტიპს
console.log(typeof firstName);
console.log(typeof sessionsDone);
console.log(typeof isStudent);
