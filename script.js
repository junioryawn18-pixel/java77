// ============================================================
// JavaScript Lab - script.js
// ============================================================

console.log("Hello World!");

// ------------------------------------------------------------
// Task 1: Create arrays to store food data
// ------------------------------------------------------------

// Array of food names (strings)
const foods = ["Pizza", "Sushi", "Tacos", "Burger", "Pasta", "Salad", "Ramen"];

// Array of food prices (numbers)
const prices = [12.99, 18.50, 9.75, 11.25, 13.00, 7.50, 14.99];

// Array of food categories (strings)
const categories = ["Italian", "Japanese", "Mexican", "American", "Italian", "Healthy", "Japanese"];

console.log("Foods array:", foods);
console.log("Prices array:", prices);
console.log("Categories array:", categories);


// ------------------------------------------------------------
// Task 2: Loop through and log specific outputs
// ------------------------------------------------------------

// Loop through the foods array and log each item with its index
console.log("\n--- All Foods ---");
for (let i = 0; i < foods.length; i++) {
    console.log(`${i + 1}. ${foods[i]} - $${prices[i]}`);
}

// Use a for...of loop to log each category
console.log("\n--- Food Categories ---");
for (let category of categories) {
    console.log(category);
}


// ------------------------------------------------------------
// Task 3: Write and call a function using a parameter
// ------------------------------------------------------------

// Function that takes a food name as a parameter and logs a greeting
function describFood(foodName) {
    console.log(`\nToday's featured item: ${foodName}! Come try it!`);
}

// Call the function with different arguments
describFood("Pizza");
describFood("Sushi");
describFood("Tacos");

// Function that calculates the total cost given an array of prices
function calculateTotal(priceArray) {
    let total = 0;
    for (let price of priceArray) {
        total += price;
    }
    return total.toFixed(2);
}

const totalCost = calculateTotal(prices);
console.log(`\nTotal cost of all items: $${totalCost}`);


// ------------------------------------------------------------
// Task 4: Use conditionals to filter items
// ------------------------------------------------------------

// Filter and log only foods that cost less than $12.00
console.log("\n--- Affordable Foods (under $12) ---");
for (let i = 0; i < foods.length; i++) {
    if (prices[i] < 12.00) {
        console.log(`${foods[i]}: $${prices[i]}`);
    }
}

// Filter and log only foods in the "Japanese" category
console.log("\n--- Japanese Foods ---");
for (let i = 0; i < foods.length; i++) {
    if (categories[i] === "Japanese") {
        console.log(`${foods[i]} - $${prices[i]}`);
    }
}

// Use an if/else if/else to categorize a price as budget, mid-range, or expensive
function priceCategory(price) {
    if (price < 10.00) {
        return "Budget-friendly";
    } else if (price >= 10.00 && price <= 15.00) {
        return "Mid-range";
    } else {
        return "Expensive";
    }
}

console.log("\n--- Price Categories ---");
for (let i = 0; i < foods.length; i++) {
    console.log(`${foods[i]}: ${priceCategory(prices[i])}`);
}


// ------------------------------------------------------------
// Task 5: Compare array lengths and find specific values
// ------------------------------------------------------------

// Compare the lengths of two arrays
console.log("\n--- Array Length Comparison ---");
console.log(`Foods array length: ${foods.length}`);
console.log(`Prices array length: ${prices.length}`);

if (foods.length === prices.length) {
    console.log("The foods and prices arrays are the same length — every food has a price!");
} else {
    console.log("Warning: The arrays are different lengths — some data may be missing.");
}

// Find the most expensive food using a loop
let maxPrice = prices[0];
let mostExpensiveFood = foods[0];

for (let i = 1; i < prices.length; i++) {
    if (prices[i] > maxPrice) {
        maxPrice = prices[i];
        mostExpensiveFood = foods[i];
    }
}
console.log(`\nMost expensive item: ${mostExpensiveFood} at $${maxPrice}`);

// Find the cheapest food
let minPrice = prices[0];
let cheapestFood = foods[0];

for (let i = 1; i < prices.length; i++) {
    if (prices[i] < minPrice) {
        minPrice = prices[i];
        cheapestFood = foods[i];
    }
}
console.log(`Cheapest item: ${cheapestFood} at $${minPrice}`);

// Check if a specific food exists in the array using indexOf
const searchFood = "Ramen";
const foundIndex = foods.indexOf(searchFood);

if (foundIndex !== -1) {
    console.log(`\n"${searchFood}" was found in the menu at index ${foundIndex}.`);
} else {
    console.log(`\n"${searchFood}" was not found in the menu.`);
}

// ============================================================
// End of Lab
// ============================================================