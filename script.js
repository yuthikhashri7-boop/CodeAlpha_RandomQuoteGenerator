const quotes = [

{

quote:"The best way to get started is to quit talking and begin doing.",

author:"Walt Disney"

},

{

quote:"Success is not final, failure is not fatal.",

author:"Winston Churchill"

},

{

quote:"Dream big and dare to fail.",

author:"Norman Vaughan"

},

{

quote:"Stay hungry, stay foolish.",

author:"Steve Jobs"

},

{

quote:"Believe you can and you're halfway there.",

author:"Theodore Roosevelt"

},

{

quote:"Do something today that your future self will thank you for.",

author:"Sean Patrick Flanery"

},

{

quote:"Hard work beats talent when talent doesn't work hard.",

author:"Tim Notke"

},

{

quote:"Never give up because great things take time.",

author:"Anonymous"

}

];

const quote = document.getElementById("quote");

const author = document.getElementById("author");

const button = document.getElementById("newQuote");

function showQuote(){

let random = Math.floor(Math.random()*quotes.length);

quote.innerHTML = `"${quotes[random].quote}"`;

author.innerHTML = "- " + quotes[random].author;

}

button.addEventListener("click",showQuote);

showQuote();