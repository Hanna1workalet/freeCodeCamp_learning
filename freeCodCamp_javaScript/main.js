"use strict";
// JS Trivia Bot

/*console.log("Hello! I'm your coding fun fact guide!");
const botName = "Trivia";
const botLocation = "here";
const favoriteLanguage = "English";
console.log("My name is " + botName + " and I live on " + botLocation + ".");
console.log("My favorite programming language is " + favoriteLanguage + ".");
let codingFact ="My favorite programming language is " + favoriteLanguage + ".";
console.log(codingFact);
codingFact = "My all time favorite programming language is " + favoriteLanguage + ".";
console.log(codingFact);
codingFact = "My favorite programming language isssss " + favoriteLanguage + ".";
console.log(codingFact);
console.log("It was fun sharing these facts with you. Goodbye! - " + botName + " from " + botLocation + ".");
*/

//Sentence Maker
/*
let adjective;
let noun ;
let verb ;
let place ;
let adjective2;
let noun2 ;
adjective = "tall";
noun = "girl";
verb = "sitting";
place = "chair";
adjective2 = "brown";
noun2 = "student";
const firstStory ="Once upon a time, there was a(n) " + adjective + " " + noun + " who loved to eat " + noun2 + ". The " + noun + " lived in a " + place + " and had " + adjective2 + " nostrils that blew fire when it was " + verb + ".";
console.log("First story: " + firstStory);
adjective = "short";
noun = "boy";
verb = "standing";
place = "ground";
adjective2 = "white";
noun2 = "teacher";
const secondStory =
"Once upon a time, there was a(n) " +
adjective +
" " +
noun +
" who loved to eat " +
noun2 +
". The " +
noun +
" lived in a " +
place +
" and had " +
adjective2 +
" nostrils that blew fire when it was " +
verb +
".";
console.log("Second story: " + secondStory);
*/
// Fortune Teller
/*
const fortune1 = "Your cat will look very cuddly today.";
const fortune2 = "The weather will be nice tomorrow.";
const fortune3 = "Be cautious of your new neighbors.";
const fortune4 = "You will find a new hobby soon.";
const fortune5 = "It would be wise to avoid the color red today.";
const randomNumber = Math.floor(Math.random() * 5 + 1);

let selectedFortune = 0;

if (randomNumber === 1) {
    selectedFortune = fortune1;
} else if (randomNumber === 2) {
    selectedFortune = fortune2;
} else if (randomNumber === 3) {
    selectedFortune = fortune3;
} else if (randomNumber === 4) {
    selectedFortune = fortune4;
} else if (randomNumber === 5) {
    selectedFortune = fortune5;
};

console.log(selectedFortune);
*/
// Boolean check function
/*
function booWho(arg){
    if (arg === true || arg === false){
        return true
    }else {
        return false
    }
}
*/
// Build email masker
/*
function maskEmail(email){
    let domain = email.slice(email.indexOf("@") - 1);
    let result = email.replace(email.slice(1), "*".repeat(email.length - domain.length - 1));
    result += domain;
    return result;
}
const email = "apple.pie@example.com";
console.log(maskEmail(email)); 
*/

// Build a Celsius to Fahrenheit Converter
/*
function convertCtof(num){
    return (num*9/5) + 32;
}
console.log(convertCtof(0));
*/

// build a card counting assistant
/*
let count = 0;
function cardCounter(card) {
    if (card > 2 && card < 10) {
        Number(card);
    if (card < 7) {
        count++;
    }
    } else {
        String(card);
    if (card === "J" || card === "Q" || card === "K" || card === "A") {
        count--;
    } else if (card === 10) {
        count--;
    }
    }
    if (count > 0) {
        return `${count} Bet`;
    } else {
        return `${count} Hold`;
    }
}
// another way
console.log(cardCounter(3));

let count = 0;
function cardCounter(card) {
    if (card >= 2 && card < 10) {
        card = Number(card);
        if (card < 7) {
            count++;
    }
    } else {
        if (card === "J" || card === "Q" || card === "K" || card === "A") {
            count--;
        } else if (card === 10) {
            count--;
        }
        card = String(card);
    }
    if (count > 0) {
        return `${count} Bet`;
    } else {
        return `${count} Hold`;
    }
}

console.log(cardCounter(6));
*/

// Build a leap year calculator
/*
function isLeapYear(year){
    if (year % 4 === 0 && year % 100 !== 0) {
        return `${year} is a leap year`;
    }else if (year % 4 === 0 && year % 100 === 0 && year % 400 === 0) {
        return `${year} is a leap year.`;
    } else {
        return `${year} is not a leap year.`;
    }
}
let year = 2024;
let result = isLeapYear(year);
console.log(result);
*/

// Implement the Truncate a string algorithm
/*
function truncateString(str, num){
    if (str.length > num){
        str = str.slice(0, num);
        str += "...";
    }
    return str.trim();
}
console.log(truncateString("A-tisket a-tasket A green and yellow basket", 8));
*/

// Confirm the Ending Tool
/*
function confirmEnding(str1, str2){
    if (str1.slice(-str2.length) === str2){
        return true;
    }else {
        return false;
    }
}

console.log(confirmEnding("Bastian", "n"));
*/

//Build a Lunch Picker Program
/*
const lunches = [];
function addLunchToEnd(arr, str) {
  arr.push(str);
  console.log(`${str} added to the end of the lunch menu.`);
  return arr;
}
function addLunchToStart(arr, str) {
  arr.unshift(str);
  console.log(`${str} added to the start of the lunch menu.`);
  return arr;
}
function removeLastLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches to remove.");
  }
  const lastItem = arr.pop();
  console.log(`${lastItem} removed from the end of the lunch menu.`);
  return arr;
}
function removeFirstLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches to remove.");
  }
  const firstItem = arr.shift();
  console.log(`${firstItem} removed from the start of the lunch menu.`);
  return arr;
}
function getRandomLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches available.");
  }else{
  const randomItem = arr[Math.floor(Math.random() * arr.length)];
  console.log(`Randomly selected lunch: ${randomItem}`);
  }
}
function showLunchMenu(arr) {
  if (arr.length !== 0) {
    console.log(`Menu items: ${arr.join(", ")}`);
  } else {
    console.log("The menu is empty.");
  }
}
showLunchMenu(["Greens", "Corns", "Beans"]);
*/

//build a golf score translator
/*
function golfScore(par, strokes){
    if (strokes === 1) {
      return "Hole-in-one!";
    } else if (strokes === par - 2) {
      return "Eagle";
    } else if (strokes === par - 1) {
      return "Birdie";
    } else if (strokes === par) {
      return "Par";
    } else if (strokes === par + 1) {
      return "Bogey";
    } else if (strokes === par + 2) {
      return "Double Bogey";
    } else if (strokes >= par + 2) {
      return "Go Home!";
    }  
}
console.log(golfScore(4, 8));
*/
//Build cargo manifest validator
/*
const manifest = {
  containerId : 4,
  destination : "hawassa".trim(),
  weight : 70,
  unit : "lb",
  hazmat : false
}

function normalizeUnit(manifest){
  const normalizedManifest = {
    containerId : manifest.containerId,
    destination : manifest.destination,
    weight: manifest.unit === "lb"
      ? manifest.weight * 0.45
      : manifest.weight,
    unit: "kg",
    hazmat : manifest.hazmat,
  };
  return normalizedManifest;
}

function validateManifest(manifest){
  let validatedManifest = {};
  if (manifest.containerId === null){
    validatedManifest.containerId = "Missing";
  }else if (typeof(manifest.containerId) !== "Number"){
    validatedManifest.containerId = "Invalid"
  }else if (manifest.destination === null){
    validatedManifest.destination = "Missing";
  }else if (typeof(manifest.destination) !== "String"){
    validatedManifest.destination = "Invalid";
  }else if (manifest.weight === null){
    validatedManifest.weight = "Missing";
  }else if (typeof(manifest.weight) !== "Number"){
    validatedManifest.weight = "Invalid";
  }else if (manifest.unit === null){
    validatedManifest.unit = "Missing";
  }else if (typeof(manifest.unit) !== "String"){
    validatedManifest.unit = "Invalid";
  }else if (manifest.hazmat === null){
    validatedManifest.hazmat = "Missing";
  }else if (typeof(manifest.hazmat) !== "Boolean"){
    validatedManifest.hazmat = "Invalid";
  }
}
  return validatedManifest;
}

function processManifest(manifest){
  if Object.keys(validatedManifest).length === 0{
    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${normalizeUnit(manifest)} kg.`);
  }else{
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(manifest.validateManifest());
  }
}
*/
// recipes
/*
const recipes = [];

const recipe1 = {
  name: "Spaghetti Carbonara",
  ingredients: ["spaghetti", "Parmesan cheese", "pancetta", "black pepper"],
  cookingTime: 22,
  totalIngredients: null,
  difficultyLevel: "",
};

const recipe2 = {
  name: "Chicken Curry",
  ingredients: [
    "chicken breast",
    "coconut milk",
    "curry powder",
    "onion",
    "garlic",
  ],
  cookingTime: 42,
  totalIngredients: null,
  difficultyLevel: "",
};

const recipe3 = {
  name: "Vegetable Stir Fry",
  ingredients: ["broccoli", "carrot", "bell pepper"],
  cookingTime: 15,
  totalIngredients: null,
  difficultyLevel: "",
};

recipes.push(recipe1, recipe2, recipe3);

function getTotalIngredients(ingredients) {
  return ingredients.length;
}

function getDifficultyLevel(cookingTime) {
  if (cookingTime <= 30) {
    return "easy";
  } else if (cookingTime <= 60) {
    return "medium";
  } else {
    return "hard";
  }
}

const recipe1TotalIngredients = getTotalIngredients(recipe1.ingredients);
console.log(recipe1TotalIngredients);

const recipe1DifficultyLevel = getDifficultyLevel(recipe1.cookingTime);
console.log(recipe1DifficultyLevel);

recipe1.totalIngredients = getTotalIngredients(recipe1.ingredients);
recipe1.difficultyLevel = getDifficultyLevel(recipe1.cookingTime);

const recipe2TotalIngredients = getTotalIngredients(recipe2.ingredients);
console.log(recipe2TotalIngredients);

const recipe2DifficultyLevel = getDifficultyLevel(recipe2.cookingTime);
console.log(recipe2DifficultyLevel);

recipe2.totalIngredients = getTotalIngredients(recipe2.ingredients);
recipe2.difficultyLevel = getDifficultyLevel(recipe2.cookingTime);

const recipe3TotalIngredients = getTotalIngredients(recipe3.ingredients);
console.log(recipe3TotalIngredients);

const recipe3DifficultyLevel = getDifficultyLevel(recipe3.cookingTime);
console.log(recipe3DifficultyLevel);

recipe3.totalIngredients = getTotalIngredients(recipe3.ingredients);
recipe3.difficultyLevel = getDifficultyLevel(recipe3.cookingTime);
*/
// Quiz Game
/*
const obj1 = {
  category: "trivia",
  question: "the biggest continuent?",
  choices: ["idk", "idk", "idk"], 
  answer: "idk"
}
const obj2 = {
  category: "trivia",
  question: "the biggest continuent?",
  choices: ["idk", "idk", "idk"],
  answer: "idk",
};
const obj3 = {
  category: "trivia",
  question: "the biggest continuent?",
  choices: ["idk", "idk", "idk"],
  answer: "idk",
};
const obj4 = {
  category: "trivia",
  question: "the biggest continuent?",
  choices: ["idk", "idk", "idk"],
  answer: "idk",
};
const obj5 = {
  category: "trivia",
  question: "the biggest continuent?",
  choices: ["idk", "idk", "idk"],
  answer: "idk",
};
const questions = [obj1, obj2, obj3, obj4, obj5]
function getRandomQuestion(questions){
  return questions[Math.random() * 5]
}
function getRandomComputerChoice(choices){
  return choices[Math.random() * 3]
}
function getResults(question, )
*/

//Factorial calculator
/*
const num = 5;
function factorialCalculator(num){
  let result = 1;
  count = 0;
  while (count < num){
    count += 1;
    result *= count;
  }
  return result
}

const factorial = factorialCalculator(num);
const resultMsg = `Factorial of ${num} is ${factorial}`;
console.log(resultMsg)
*/
//build a string repeating function
/*
function repeatStringNumTimes(str, num){
  let result = "";
  if (num <= 0){
    return "";
  }
  else{
    let count = 0;
    while (num > count){
      count += 1;
      result += str;
    }
  }
  return result;
}
console.log(repeatStringNumTimes("*", 3));
*/
//build a vowel counter
/*
function getVowelCount(sentence) {
  let count = 0;
  const vawels = "AEIOUaeiou";
  for (const i of sentence) {
    if (vawels.includes(i)) {
      count += 1;
    }
  }
  return count;
}
console.log(getVowelCount("Apples are tasty fruits"));
*/
//build a consonant counter
/*
function getConsonantCount(sentence) {
  const vowels = "aeiou";
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (
      !vowels.includes(char) &&
      char !== " " &&
      char !== "," &&
      char !== "!"
    ) {
      count++;
      console.log(char);
    }
  }
  return count;
}
console.log(getConsonantCount("Hello, World!"));
*/
//build a punctuation counter
/*
function getPunctuationCount(sentence) {
  const letters = "aeioubcdfghjklmnpqrstvwxyz";
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (!letters.includes(char) && char !== " ") {
      count++;
    }
  }
  return count;
}
console.log(getPunctuationCount("What's going on here?"));
*/
//build a word counter
/*
function getWordCount(sentence) {
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (char === " ") {
      count++;
    }
  }
  if (count > 0){
    count++;
  }
  return count;
}
console.log(getWordCount("When are you gonna start learning to code?"));
*/
//build Longets word finder app
/*
function findLongestWordLength(str){
  const strArrey = str.split(" ");
  let max = 0;
  for (const word of strArrey){
    if (word.length > max){
      max = word.length;
    }
  }
  return max
}
console.log(
  findLongestWordLength("The quick brown fox jumped over the lazy dog"));
*/
//mutations algorithm
/*
function mutation(arr){
  for (const char of arr[1].toLowerCase()){
    if (!arr[0].toLowerCase().includes(char)){
      return false
    }
  }
  return true
}
console.log(mutation(["hello", "Hello"]));
*/
//missing letter detector
/*
function fearNotLetter(str){
  let alph = "abcdefghijklmnopqrstuvwxyz";
  const ind = alph.indexOf(str[0]);
  for (const char of alph.slice(ind)){
    if (!str.includes(char)){
      return char
    }
  }
}
console.log(fearNotLetter("abce"));
*/
//profile lookup
/*
let contacts = [
  {
    firstName: "Akira",
    lastName: "Laine",
    number: "0543236543",
    likes: ["Pizza", "Coding", "Brownie Points"],
  },
  {
    firstName: "Harry",
    lastName: "Potter",
    number: "0994372684",
    likes: ["Hogwarts", "Magic", "Hagrid"],
  },
  {
    firstName: "Sherlock",
    lastName: "Holmes",
    number: "0487345643",
    likes: ["Intriguing Cases", "Violin"],
  },
  {
    firstName: "Kristian",
    lastName: "Vos",
    number: "unknown",
    likes: ["JavaScript", "Gaming", "Foxes"],
  },
];
function lookUpProfile(name, property){
  for (const contact of contacts){
    if (name === contact.firstName){
      if (property in contact) {
        return contact[property];
      }
      else {
        return "No such property"
      }
    }
  }
  return "No such contact";
}
function sortByPriorityDescending(crew){
  for (let i = 0; i < crew.length - 1; i++){
    for (let j = i + 1; j < crew.length - 1; j++ ){
      if (crew[i] < crew[j]){
        const temp = crew[j];
        crew[j] = crew[i];
        crew[i] = temp;
      }
    }
  }
}
console.log(sortByPriorityDescending("Kristian", "lastName"));
*/
//space mission roaster
/*
const squad = [];

const firstAstronaut = {
  id: 1,
  name: "Andy",
  role: "Commander",
  isEVAEligible: true,
  priority: 3
};

function addCrewMember(crew, astronaut) {
  for (let i = 0; i < crew.length; i++) {
    if (crew[i].id === astronaut.id) {
      console.log("Duplicate ID: " + astronaut.id);
      return;
    }
  }
  crew.push(astronaut);
}

addCrewMember(squad, firstAstronaut);

const remainingCrew = [
  { id: 2, name: "Bart", role: "Pilot", isEVAEligible: false, priority: 8 },
  { id: 3, name: "Caroline", role: "Engineer", isEVAEligible: true, priority: 4 },
  { id: 4, name: "Diego", role: "Scientist", isEVAEligible: false, priority: 1 },
  { id: 5, name: "Elise", role: "Medic", isEVAEligible: true, priority: 7 },
  { id: 6, name: "Felix", role: "Navigator", isEVAEligible: true, priority: 6 },
  { id: 7, name: "Gertrude", role: "Communications", isEVAEligible: false, priority: 4 },
  { id: 8, name: "Hank", role: "Mechanic", isEVAEligible: true, priority: 2 },
  { id: 9, name: "Irene", role: "Specialist", isEVAEligible: true, priority: 5 },
  { id: 10, name: "Joan", role: "Technician", isEVAEligible: false, priority: 1 },
];

for (let i = 0; i < remainingCrew.length; i++) {
  addCrewMember(squad, remainingCrew[i]);
}

function swapCrewMembers(crew, fromIndex, toIndex) {
  if (
    fromIndex < 0 || 
    toIndex < 0 ||
    fromIndex >= crew.length ||
    toIndex >= crew.length
  ) {
    console.log("Invalid crew indices");
    return;
  }

  const updatedCrew = crew.slice();
  updatedCrew[fromIndex] = updatedCrew.splice(toIndex, 1, updatedCrew[fromIndex])[0];

  return updatedCrew; 
}

const updatedSquad = swapCrewMembers(squad, 2, 5);

function sortByPriorityDescending(crew) {
  for (let i = 0; i < crew.length - 1; i++) {
    for (let j = 0; j < crew.length - 1 - i; j++) {
      if (crew[j].priority < crew[j + 1].priority) {
        const temp = crew[j];
        crew[j] = crew[j + 1];
        crew[j + 1] = temp;
      }
    }
  }
}

function getEVAReadyCrew(crew) {
  const eligible = [];
  for (const astronaut of crew) {
    if (astronaut.isEVAEligible) eligible.push(astronaut);
  }
  sortByPriorityDescending(eligible); 

  return eligible;
}

const EVAReadySquad = getEVAReadyCrew(updatedSquad);

function chunkCrew(crew, size) {
  if (size < 1) {
    console.log("Chunk size must be >= 1");
    return;
  }
  
  let chunks = [];
  for (let i = 0; i < crew.length; i += size){
    chunks.push(crew.slice(i, i + size));
  }  
  return chunks
}

console.log(chunkCrew(squad, 3))
const EVAChunks = chunkCrew(squad, 3);
for (let i = 0; i < EVAChunks.length; i++) {
  console.log(`Chunk ${i + 1}:`);
  for (let j = 0; j < EVAChunks[i].length; j++) {
    console.log(EVAChunks[i][j].name);
  }
}
*/
//chunky monkey algorithm
/*
function chunkArrayInGroups(arr, num){
  res = []
  for (let i = 0; i < arr.length; i += num){
    res.push(arr.slice(i, i+num))
  }
  return res
}
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5, 6], 3));
*/
//device loan ledger
/*
const equipmentLedger = {
  "1": { type: "PC", status: "CheckedOut", borrower: { name: "John Smith", email: "john@acme.org" }, dueDate: "11/30/2025" },
  "2": { type: "Laptop", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" },
  "3": { type: "Laptop", status: "CheckedOut", borrower: { name: "Jane Doe", email: "jane@acme.org" }, dueDate: "10/31/2025" },
  "4": { type: "iPad", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" }
};function checkoutDevice(ledger, assetTag, borrower) {
  if (!ledger[assetTag]) {
    return {
      ledger: ledger,
      message: `${assetTag} not found.`,
    };
  }

  if (ledger[assetTag].status === "CheckedOut") {
    return {
      ledger: ledger,
      message: `${assetTag} is already checked out.`,
    };
  }

  const clonedLedger = loadLedger(serializeLedger(ledger));
  const device = clonedLedger[assetTag];

  device.borrower.name = borrower.name;
  device.borrower.email = borrower.email;
  device.status = "CheckedOut";

  return {
    ledger: clonedLedger,
    message: `${assetTag} borrowed by ${borrower.name}.`,
  };
}

function checkinDevice(ledger, assetTag) {
  if (!ledger[assetTag]) {
    return {
      ledger: ledger,
      message: `${assetTag} not found.`,
    };
  }

  const clonedLedger = loadLedger(serializeLedger(ledger));
  const device = clonedLedger[assetTag];

  device.borrower.name = "";
  device.borrower.email = "";
  device.dueDate = "";
  device.status = "CheckedIn";

  return {
    ledger: clonedLedger,
    message: `${assetTag} is checked in.`,
  };
}

function listOverdueDevices(ledger, today) {
  const overdueDevices = [];

  const todayParts = today.split("/");
  const todayMonth = Number(todayParts[0]);
  const todayDay = Number(todayParts[1]);
  const todayYear = Number(todayParts[2]);

  const todayNumber = todayYear * 10000 + todayMonth * 100 + todayDay;

  for (const assetTag in ledger) {
    const device = ledger[assetTag];

    ```
if (device.status === "CheckedOut") {
  const dueDateParts = device.dueDate.split("/");

  const dueMonth = Number(dueDateParts[0]);
  const dueDay = Number(dueDateParts[1]);
  const dueYear = Number(dueDateParts[2]);

  const dueDateNumber = dueYear * 10000 + dueMonth * 100 + dueDay;

  if (dueDateNumber < todayNumber) {
    overdueDevices.push(device);
  }
}
```;
  }

  overdueDevices.sort(function (a, b) {
    const firstDateParts = a.dueDate.split("/");
    const firstDate =
      Number(firstDateParts[2]) * 10000 +
      Number(firstDateParts[0]) * 100 +
      Number(firstDateParts[1]);

    ```
const secondDateParts = b.dueDate.split("/");
const secondDate = Number(secondDateParts[2]) * 10000 +
                   Number(secondDateParts[0]) * 100 +
                   Number(secondDateParts[1]);

return firstDate - secondDate;
```;
  });

  return overdueDevices;
}

function serializeLedger(ledger) {
  return JSON.stringify(ledger);
}

function loadLedger(ledger) {
  return JSON.parse(ledger);
}
*/
// heritage library catalog
/*
const rawCatalogCards = [
  "From a Buick 8 | King, Stephen | 2002 | Shelf K7",
  "The Shining | King, Stephen | 1977 | Shelf K1",
  "The Stand | King, Stephen | 1978 | Shelf K2",
  "It | King, Stephen | 1986 | Shelf K3",
  "Misery | King, Stephen | 1987 | Shelf K4",
  "Do Androids Dream of Electric Sheep? | Dick, Philip K. | 1968 | Shelf D5",
  "I, Robot | Asimov, Isaac | 1950 | Shelf A8",
  "Foundation | Asimov, Isaac | 1951 | Shelf A9",
  "Dune | Herbert, Frank | 1965 | Shelf H3",
  "Neuromancer | Gibson, William | 1984 | Shelf G8",
  "Snow Crash | Stephenson, Neal | 1992 | Shelf S6",
  "The Martian | Weir, Andy | 2011 | Shelf W5",
  "Ender's Game | Card, Orson Scott | 1985 | Shelf C2",
  "The Hitchhiker's Guide to the Galaxy | Adams, Douglas | 1979 | Shelf A1",
  "Ready Player One | Cline, Ernest | 2011 | Shelf C7",
  "The Dark Tower: The Gunslinger | King, Stephen | 1982 | Shelf K5",
  // edge cases: missing data
  "Unknown Title |  | 1975 | Shelf X1",
  "Mysterious Manuscript | Unknown Author |  | Shelf Z9",
  "Ancient Scroll | Anonymous | 850 | ",
];

function parseCard(rawString) {
  const parts = rawString.split("|");
  const trimmedParts = [];
  for (let i = 0; i < parts.length; i++) {
    trimmedParts.push(parts[i].trim());
  }
  const title = trimmedParts[0];
  const author = trimmedParts[1];
  const year = trimmedParts[2];
  const location = trimmedParts[3];
  return {
    title: title || "Unknown",
    author: author || "Unknown",
    year: year ? parseInt(year) : "Unknown",
    location: location || "Unknown",
  };
}

function parseCatalog(rawCards) {
  const catalog = [];
  for (let i = 0; i < rawCards.length; i++) {
    catalog.push(parseCard(rawCards[i]));
  }
  return catalog;
}

const catalog = parseCatalog(rawCatalogCards);
console.log(catalog);

function findByAuthor(catalog, author) {
  const searchTerm = author.toLowerCase();
  const results = [];
  for (const i in catalog) {
    if (i[author].toLowerCase().includes(searchTerm)) {
      results.push(i);
    }
  }
  return results;
}
console.log(findByAuthor(catalog, "King"))
*/
//smart pantry resotoker
/*
const pantry = [
  {
    sku: "A10",
    name: "Tomatoes",
    qty: 4,
    expires: "2027-01-01",
    zone: "fridge",
  },
  {
    sku: "D43",
    name: "Pineapples",
    qty: 2,
    expires: "2020-01-01",
    zone: "general",
  },
];

const rawData = [
  "A10|Tomatoes|5|2027-01-01",
  "B21|Bananas|10|2027-01-01",
  "C32|Eggs|3|2027-01-01|fridge",
  "C32|Eggs|3|2027-01-01",
  "D43|Pineapples|0|2027-01-01",
  "E54|Peppers|-1|2027-01-01|fridge",
];
function parseShipment(rawData){
  const parsed = [];
  for (let item of rawData) {
    const [sku, name, qty, expires, zone] = item.split("|");
    if (parsed.some(item => item.sku === sku)) {
      continue;
    }
    parsed.push({
      sku,
      name,
      qty: Number(qty),
      expires,
      zone: zone || "general",
    });
  }
  return parsed;
}


function planRestock(pantry, shipment){
  let actions = [];
  for (const item of shipment){
    if (item.qty <= 0){
      actions.push({type: "discard", item });
    }
    else if(pantry.some(p => p.sku === item.sku)){
      actions.push({type: "restock", item});
    }
    else{
      actions.push({type: "donate", item});
    }
  }
  return actions;
}

function groupByZone(actions){
  const group = {}
  for (const action of actions){
    if (!Object.hasOwn(group, action.item.zone)){
      group[action.item.zone] = [];
    }
    group[action.item.zone].push(action);
  }
  return group;
}

function clonePantry(pantry){
  return JSON.parse(JSON.stringify(pantry))
}
console.log(groupByZone(planRestock(clonePantry(pantry), parseShipment(rawData))));
*/
//fastival flow croed simulater
/*
const morningGates = [
  { id: "North", capacity: 5, queue: [3, 6, 2, 4] },
  { id: "East", capacity: 3, queue: [2, 4, 3, 5] },
  { id: "South", capacity: 4, queue: [1, 2, 3, 1] },
  { id: "West", capacity: 2, queue: [4, 1, 2, 3] },
];

const nightGates = [
  { id: "North", capacity: 4, queue: [6, 2, 5, 1] },
  { id: "East", capacity: 2, queue: [3, 3, 4, 2] },
  { id: "South", capacity: 5, queue: [2, 1, 2, 3] },
  { id: "West", capacity: 3, queue: [5, 2, 1, 4] },
];

function initializeThroughput(gates) {
  const summary = {};
  for (const gate of gates) {
    summary[gate.id] = 0;
  }
  return summary;
}

function processGateFlow(gate, tickIndex) {
  let currentTickQueue = gate.queue[tickIndex];
  let processed = 0;
  while (currentTickQueue > 0 && processed < gate.capacity) {
    currentTickQueue--;
    processed++;
  }
  return {
    processed: processed,
    overflow: currentTickQueue,
  };
}

function rerouteOverflow(gates, currentGate, tickIndex, overflowAmount) {
  const currentIndex = gates.indexOf(currentGate);
  const nextGateIndex = (currentIndex + 1) % gates.length;
  gates[nextGateIndex].queue[tickIndex] += overflowAmount;
  console.log(
    overflowAmount + " attendees rerouted to " + gates[nextGateIndex].id,
  );
}

function handleGateAtTick(gates, gate, tickIndex, throughputSummary) {
  console.log("\nProcessing " + gate.id + "...");
  console.log(gate.queue[tickIndex] + " attendees arriving.");
  const result = processGateFlow(gate, tickIndex);
  throughputSummary[gate.id] += result.processed;
  if (result.overflow > 0) {
    console.log("Overflow of " + result.overflow + " attendees. Rerouting...");
    rerouteOverflow(gates, gate, tickIndex, result.overflow);
  }
}

function printSummary(summary) {
  console.log("\nThroughput Summary");
  for (const gateId in summary) {
    console.log(gateId + ": " + summary[gateId] + " attendees processed");
  }
}

function simulateFestival(gates, timeBlock) {
  console.log("\n" + timeBlock + " Simulation");
  const throughputSummary = initializeThroughput(gates);
  const maxTicks = gates[0].queue.length;
  let tickIndex = 0;
  while (tickIndex < maxTicks) {
    console.log("\nTick " + (tickIndex + 1));
    for (let gate in gates) {
      handleGateAtTick(gates, gate, tickIndex, throughputSummary);
    }
    tickIndex++;
  }
}
console.log(simulateFestival(nightGates, "night"))
*/
// traffic light sequencer
/*
const config1 = {
  fault: false,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 4 },
  ],
};

const config2 = {
  fault: false,
  phases: [
    { color: "red", duration: 3 },
    { color: "yellow", duration: -2 },
    { color: "green", duration: 6 },
  ],
};

const config3 = {
  fault: true,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 6 },
  ],
};

const config4 = {
  fault: false,
  phases: [],
};
function runSequence(config, cycles) {
  if (config.phases.length === 0){
    console.log("No phases found");
    return 
  }
  if (config.fault){
    console.log("Faulted phase!"); 
    return
  }
  while (cycles > 0){
    for (let phase of config.phases){
      if (phase.duration <= 0){
        console.log("Invalid phase detected");
        continue
        }
        console.log(`Switching to ${phase.color} for ${phase.duration} s`);
    }
    cycles -= 1;
  }
}
function generateTimeline(config, cycles){
  let total = 0;
  let elapsed = []
  while (cycles > 0) {
    for (let phase of config.phases) {
      total += phase.duration;
      elapsed.push(total)
    }
    cycles -= 1;
  }
  return elapsed
}
console.log(generateTimeline(config2, 2));
*/
//proofreading tool
/*
function isPlindrome(word){
  word = word.toLowerCase();
  for (let i=0; i<word.length/2; i++){
    const j = word.length - 1 - i;
      if (word[i]!==word[j]){
        return false;
      }
    }
  return true;
}
function findPalindromeBreaks(words){
  let palindroms = [];
  for (let i=0; i<words.length; i++){
    if (!isPlindrome(words[i])){
      palindroms.push(i);
    }
  }
  return palindroms;
}
function findRepeatedPhrases(words, phraseLength) {
  if (phraseLength >= words.length) {
    return [];
  }

  const seen = new Map(); // phrase -> [start indices]

  for (let i = 0; i <= words.length - phraseLength; i++) {
    const phrase = words.slice(i, i + phraseLength).join(" ");
    if (!seen.has(phrase)) {
      seen.set(phrase, []);
    }
    seen.get(phrase).push(i);
  }

  const result = [];
  for (const indices of seen.values()) {
    if (indices.length > 1) {
      result.push(...indices);
    }
  }

  return result.sort((a, b) => a - b);
}
function analyzeTexts(texts, phraseLength){
  let analyzed = []
  for (const words of texts){
    analyzed.push({
      repeatedPhrases: findRepeatedPhrases(words, phraseLength),
      palindromeBreaks: findPalindromeBreaks(words, phraseLength)
    });
  }
  return analyzed
}
*/
//revers string
/*
function reverseString(str) {
  let reverse = "";
  for (let i = str.length - 1; i >=0; i--) {
    reverse += str[i];
  }
  return reverse;
}
console.log(reverseString("hello"))
*/
//Largest number finder
/*
function largestOfAll(arrs) {
  let large = [];
  for (let i=0; i<arrs.length; i++){
    function largest(arr){
      let max = arr[0];
      for (let j=0; j<arr.length; j++){
        console.log(arr[j])
        console.log(max)
        if (arr[j] > max){
          max = arr[j]
        }
      }
      return max;
  }
  large.push(largest(arrs[i]));
}
  return large
}
console.log(
  largestOfAll([
    [13, 27, 18, 26],
    [4, 5, 1, 3],
    [32, 35, 37, 39],
    [1000, 1001, 857, 1],
  ]),
);
*/
// first element finder
/*
function findElement(arr, func){
  for (let element of arr){
    if (func(element)){
      return element
    };
  }
  return
}
console.log(
  findElement([], function (num) {
    return num > 0;
  }),
);
*/
// slice and splice algorithm
/*
function frankenSplice(arr1, arr2, index){
  return [...arr2.slice(0,index), ...arr1, ...arr2.slice(index)];
}
console.log(frankenSplice([1, 2, 3, 4], [], 0));
*/
// pyramid generator
/*
function pyramid(str, row, direction){
  let res = "\n";
  if (direction){
    let col = 2*row - 1;
    for (let i=0; i<row; i++){
      res += " ".repeat(i) + str.repeat(col) + "\n";
      col -= 2
    }
  }
  else{
    let col = 1
    for(let i = row-1; i>=0; i--){
      res += " ".repeat(i) + str.repeat(col) + "\n";
      col += 2
    }
  }
  return res
}
console.log(pyramid("o", 4, false));
*/
// gradebook app
/*
function getAverage(arr){
  let sum = 0;
  for (const grade of arr){
    sum += grade;
  }
  return sum / arr.length;
}
function getGrade(score){
  if (score === 100){
    return "A+";
  }
  else if (score >= 90){
    return "A";
  }
  else if (score >= 80){
    return "B";
  }
  else if (score >= 70){
    return "C";
  }
  else if (score >=60){
    return "D";
  }
  else{
    return "F";
  }
}
function hasPassingGrade(score){
  const grade = getGrade(score);
  if (grade === "F"){
    return false;
  }
  else{
    return true;
  }
}
function studentMsg(scores, stuScore){
  if (hasPassingGrade(stuScore)){
    return `Class average: ${getAverage(scores)}. Your grade: ${getGrade(stuScore)}. You passed the course.`;
  }
  else{
    return `Class average: ${getAverage(scores)}. Your grade: ${getGrade(stuScore)}. You failed the course.`;
  }
}
console.log(studentMsg([56, 23, 89, 42, 75, 11, 68, 34, 91, 19], 100));
*/
//Restore a Coherent Narrative from an Array of Story Fragment
/*
const shuffledFragments = [
  {
    id: 15,
    text: "and, after a time, passed the place where the Hare was sleeping.",
  },
  { 
    id: 12, 
    text: "he lay down beside the course to take a nap" },
  ,
  {
    id: 11,
    text: "and to make the Tortoise feel very deeply how ridiculous it was for him to try a race with a Hare,",
  },
  { id: 7, text: "but for the fun of the thing he agreed." },
  { id: 19, text: "The Hare now ran his swiftest," },
  ,
  {
    id: 1,
    text: "A Hare was making fun of the Tortoise one day for being so slow.",
  },
  { id: 14, text: "The Tortoise meanwhile kept going slowly but steadily," },
  { id: 9, text: "marked the distance and started the runners off." },
  ,
  { id: 5, text: "I'll run you a race and prove it.\"" },
  { id: 17, text: "and when at last he did wake up," },
  { id: 2, text: '"Do you ever get anywhere?" he asked with a mocking laugh.' },
  { id: 12, text: "he lay down beside the course to take a nap" },
  ,
  { id: 8, text: "So the Fox, who had consented to act as judge," },
  { id: 20, text: "but he could not overtake the Tortoise in time." },
  { id: 5, text: "I'll run you a race and prove it.\"" },
  {
    id: 6,
    text: "The Hare was much amused at the idea of running a race with the Tortoise,",
  },
  ,
  { id: 13, text: "until the Tortoise should catch up." },
  { id: 10, text: "The Hare was soon far out of sight," },
  { id: 12, text: "he lay down beside the course to take a nap" },
  { id: 18, text: "the Tortoise was near the goal." },
];
function compactFragments(fragments) {
  const compactedFragments = [];
  for (const fragment of fragments){
    if (fragment === undefined){
      console.log(`[COMPACTED] Undefined fragment found and removed.`);
      continue;
    }
    else{
      compactedFragments.push(fragment);
    }
  }
  return compactedFragments;
}
const compactedShuffledFragments = compactFragments(shuffledFragments);
function sortFragments(fragments) {
  if (fragments.length <= 1) {
    return fragments;
  }
  let mid = [];
  let right = [];
  let left = [];
  for (let fragment of fragments) {
    if (fragment.id > fragments[0].id) {
      right.push(fragment);
    } else if (fragment.id < fragments[0].id) {
      left.push(fragment);
    }
    else{
      mid.push(fragment);
    }
  }
  const sortedFragments = [
    ...sortFragments(left), ...mid, ...sortFragments(right)]; //quick sort algorithm
  return sortedFragments;
}
const sortedFragments = sortFragments(compactedShuffledFragments);
function dedupeFragments(fragments) {
  let dedupedFragments = [];
  for (let i = 0; i < fragments.length; i++) {
    if ( i > 0 && fragments[i].id === fragments[i - 1].id) {
      console.log(`[DEDUPED] Duplicate fragment found with ID ${fragments[i].id} and removed.`);
      continue;
    }
    dedupedFragments.push(fragments[i]);
  }
  return dedupedFragments;
}
const dedupedFragments = dedupeFragments(sortedFragments);
function fillMissingFragments(fragments) {
  const filledFragments = [];
  let id = 1
  for (let i = 0; i < fragments.length; i++) {
    if (fragments[i].id != id){
      console.log(`[FILLED] Missing fragment with ID ${id} added.`);
      filledFragments.push({ id: id, text: "[...]" });
      id++
      i--
    }
    else{
      filledFragments.push(fragments[i]);
      id++;
    }
  }
  return filledFragments;
}
const filledFragments = fillMissingFragments(dedupedFragments);
function assembleStory(fragments) {
  let str = "";
  for (let i = 0; i < fragments.length; i++) {
    if (i > 0) str += "\n";
    str += fragments[i].text;
  }
  return str;
}
console.log(assembleStory(filledFragments));
*/
// Title case converter
/*
function titleCase(str){
  let titleCased = str.split(" ");
  for (let i=0; i<titleCased.length; i++){
    titleCased[i] = titleCased[i][0].toUpperCase() + titleCased[i].slice(1).toLowerCase();
  }
  return titleCased.join(" ");
}
console.log(titleCase("I like to code"));
*/
// falsy remover
/*
function bouncer(arr){
  return arr.filter(Boolean);
}
console.log(bouncer([false, null, 0, NaN, undefined, ""]));
*/
// inventory managment program
/*
let inventory = [];
function findProductIndex(name){
  for (let i=0; i<inventory.length; i++){
    if (inventory[i].name === name.toLowerCase()){
      return i;
    }
  }
  return -1;
}
function addProduct(product){
  product.name = product.name.toLowerCase();
  for (let i=0; i<inventory.length; i++){
    if (inventory[i].name === product.name){
      inventory[i].quantity += product.quantity;
      console.log(`${product.name} quantity updated`);
      return;
    }
  }
  inventory.push(product);
  console.log(`${product.name} added to inventory`);
}
function removeProduct(name, quantity){
  name = name.toLowerCase();
  const index = findProductIndex(name);
  if (index === -1){
    console.log(`${name} not found`);
    return;
  }
  if (inventory[index].quantity < quantity) {
    console.log(
      `Not enough ${name} available, remaining pieces: ${inventory[index].quantity}`,
    );
    return;
  }
  inventory[index].quantity -= quantity;
  console.log(`Remaining ${name} pieces: ${inventory[index].quantity}`);
  if (inventory[index].quantity === 0) {
    inventory.splice(index, 1);
  }
}

console.log(addProduct({ name: "FLOUR", quantity: 5 }));
console.log(inventory);
console.log(findProductIndex("flour"));
console.log(removeProduct("FLOUR", 5));
console.log(removeProduct("FLOUR", 10));
*/
//unique sorted union
/*
function uniteUnique (){
  let res = [];
  for (let i = 0; i < arguments.length; i++){
    for (let j = 0; j < arguments[i].length; j++){
      if (!res.includes(arguments[i][j])){
        res.push(arguments[i][j]);
      }
  }
}
return res;
}
console.log(uniteUnique([1, 3, 2], [5, 2, 1, 4], [2, 1]));
*/
//password generator app
/*
function generatePassword(length) {
  const charset =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
    let password = "";
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return password;
  }
let password = generatePassword(12);
console.log(  `Generated password: ${password}`);
*/
//sum all nummbers algorithm
/*
function sumAll(arr) {
  let sum = 0;
  for (let i = Math.min(...arr); i <= Math.max(...arr); i++) {
    sum += i;
  }
  return sum;   
}
console.log(sumAll([1, 4]));
*/
//DNA pair generator
/*
function pairElement(str) {
  let pairs = [];
  for (let i = 0; i < str.length; i++) {
    switch (str[i]) {
      case "A":
        pairs.push(["A", "T"]);
        break;
      case "T":
        pairs.push(["T", "A"]);
        break;
      case "C":
        pairs.push(["C", "G"]);
        break;
      case "G":
        pairs.push(["G", "C"]);
        break;
    }
  }
  return pairs;
}
console.log(pairElement("ATCGA"))
*/
// HTML entity converter
/*
function convertHTML(str) {
  const htmlEntities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
  };
  for (const entity in htmlEntities) {
    str = str.replace(new RegExp(entity, "g"), htmlEntities[entity]);
  }
  return str;
}
console.log(convertHTML("Dolce & Gabbana"));
console.log(convertHTML("Schindler's List"));  
*/
// odd fibonacci sum calculator
/*
function sumFibs(num) {
  let a = 0, b = 1, sum = 0;
  while (b <= num) {
    if (b % 2 !== 0) {
      sum += b;
    }
    [a, b] = [b, a + b];
  }
  return sum;
}
console.log(sumFibs(4));
*/
//Element skipper
/*
function dropElements(arr, func) {
  for (let i = 0; i < arr.length; i++) {
    if (func(arr[i])) {
      return arr.slice(i);
    }
  }
  return [];
}
console.log(
  dropElements([1, 2, 3], function (n) {
    return n > 0;
  }),
);
*/
// playlist remix engine
/*
const playlists = [
  [
    {
      trackId: "trk101",
      artist: "Velvet Comet",
      title: "Crimson Afterglow",
      votes: 5,
      bpm: 122,
    },
    {
      trackId: "trk102",
      artist: "Neon Harbor",
      title: "Static Horizon",
      votes: 2,
      bpm: 108,
    },
    {
      trackId: "trk103",
      artist: "Lunar Arcade",
      title: "Midnight Frequency",
      votes: 4,
      bpm: 128,
    },
  ],
  [
    {
      trackId: "trk201",
      artist: "Solar Echo",
      title: "Glass Skyline",
      votes: 3,
      bpm: 115,
    },
    {
      trackId: "trk202",
      artist: "Velvet Comet",
      title: "Satellite Hearts",
      votes: 6,
      bpm: 124,
    },
  ],
];
function flattenPlaylists(playlist) {
  if (!Array.isArray(playlist)) {
    return [];
  } 
  for (let i=0; i<playlist.length; i++){
    for (let j = 0; j<playlist[i].length; j++){
      playlist[i][j].source = [i , j];
    }
  }
  return playlist.flat();
}
function scoreTracks(playlist){
  for (const i of playlist){
    i.score = i.votes * 10 - Math.abs(i.bpm - 120)
  }
  return playlist
}
function dedupeTracks(playlist){
  let deduped = []
  let ids = [];
  for (let i = 0; i < playlist.length; i++){
    if (ids.includes(playlist[i].trackId)){
      continue;
    }
    else{
      deduped.push(playlist[i]);
      ids.push(playlist[i].trackId);
    }
  }
  return deduped;
}
function enforceArtistQuota(playlist, maxPerArtist) {
  let count = {};
  let result = [];
  for (const track of playlist) {
    count[track.artist] = (count[track.artist] || 0) + 1;
    
    if (count[track.artist] <= maxPerArtist){
      result.push(track)
    }
  }
  return result;
}
function buildSchedule(tracks){
  let result = [];
  for (let i = 0; i<tracks.length; i++){
    result.push({slot:i+1, trackId: tracks[i].trackId});
  }
  return result;
}
function remixPlaylist(playlists, maxPerArtist){
  return buildSchedule(enforceArtistQuota(dedupeTracks(flattenPlaylists(playlists)), maxPerArtist));
}
*/

//data sanitizer sweep process
/*
function sanitizeLog(entry, disallowedCharacters){
  let entryArr = "";
  for (let i = 0; i<entry.length; i++){
    if (!disallowedCharacters.includes(entry[i])){
      entryArr += (entry[i])
    }
    else{
      entryArr += ("#")
    }
  }
  return entryArr
}
function cleanLogs(logs, disallowedCharacters){
  let info = 0;
  let sanitized = 0;
  let entry = 0;
  for (let log of logs){
    entry += 1;
    if (log.includes("$")){
      return "Sanitizing stopped. Failure Reason: Fatal character occurred.";
    }
    if (log[0] === "/"){
      info += 1;
      continue;
    }
    else{
      sanitizeLog(log, disallowedCharacters);
      sanitized += 1;
    }
  }
  return `Total Entry Count: ${entry}. Sanitized Entry Count: ${sanitized}. Informational Entry Count: ${info}. Finished sanitizing logs.`;
}

let logs_1 = [
  "INFO: Server started on port 3000",
  "DEBUG: user=admin token=abc123 connected",
  "WARN: High memory usage detected at 87%",
];

let logs_2 = [
  "FATAL: System overload detected, shutting down",
  "DEBUG: token=def456$ refreshed for session",
  "ERROR: Null pointer exception in module auth",
];

let logs_3 = [
  "ERROR: Failed to connect to db, retry=3",
  "DEBUG: api_key=XYZ789 used in request",
  "/INFO: Cache cleared successfully",
  "WARN: Disk usage at 92%, threshold=90%",
  "/INFO: Disk usage stabilized",
];
console.log(cleanLogs(logs_1, ["a", "A", "c", "T"]));
*/
// book Organizer
const books = [
  {
    title: "The Stranger",
    authorName: "Albert Camus",
    releaseYear: 1967,
  },
  {
    title: "Artemis",
    authorName: "Andy Weir",
    releaseYear: 2017,
  },
  {
    title: "The midnight library",
    authorName: "Matt Haig",
    releaseYear: 2021,
  },
];
function sortByYear(book1, book2) {
  if (book1.releaseYear < book2.releaseYear) {
    return -1;
  } else if (book1.releaseYear > book2.releaseYear) {
    return 1;
  } else if (book1.releaseYear === book2.releaseYear) {
    return 0;
  }
}
let filteredBooks = books.filter((book) => book.releaseYear <= 2020);
filteredBooks.sort( sortByYear);
console.log(sortByYear(books[0], books[1]));
console.log(filteredBooks)


