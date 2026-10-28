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