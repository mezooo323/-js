//Step 1: Create Weathers Array that has 4 objects ("sunny" object, "rainy" object, "cold" object, "windy" object)
    // Each weather object should have 3 properties:
        // 1. name (like "sunny")
        // 2. advice (like “Wear sunglasses”)
        // 3. isGoodMood (true or false to tell if it’s a happy or not-so-happy day)
        

// Step 2: Create checkWeather() function to run when the user types a weather name in the text box and clicks the button 
    // in this function we should compare the user input weather type name with each of our Weather types name [Use if...else if...else].
    // Based on these comparisons, we will add the correct weather advice as text content inside the <p id="output"></p> element.
    // After add the correct weather advice, we will also check if the weather has a good mood or not using the ternary operator.
    // If it's a good mood (true), we will add "Enjoy your day!" message, otherwise we will add "Stay safe!" message.
    // If the user enters a weather name that doesn't match any of our objects, we will show: "Weather not recognized. Try again!"

const weathers = [
  { name: "sunny", advice: "Wear sunglasses", isGoodMood: true },
  { name: "rainy", advice: "Take an umbrella", isGoodMood: false },
  { name: "cold", advice: "Wear a heavy coat", isGoodMood: true },
  { name: "windy", advice: "Wear a windbreaker", isGoodMood: false }
];

function checkWeather() {
  const userInput = document.getElementById("weatherInput").value;
  const output = document.getElementById("output");
  let selectedWeather = null;

  if (userInput === weathers[0].name) {
    selectedWeather = weathers[0];
  } 
  else if (userInput === weathers[1].name) {
    selectedWeather = weathers[1];
  } 
  else if (userInput === weathers[2].name) {
    selectedWeather = weathers[2];
  }
   else if (userInput === weathers[3].name) {
    selectedWeather = weathers[3];
  }

  if (selectedWeather !== null) {
    let moodMessage;
    if (selectedWeather.isGoodMood === true) {
      moodMessage = "Enjoy your day!";
    }
     else {
      moodMessage = "Stay safe!";
    }
    output.textContent = selectedWeather.advice + ". " + moodMessage;
  } 
  else {
    output.textContent = "Weather not recognized. Try again!";
  }
}