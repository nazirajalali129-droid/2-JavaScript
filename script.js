// 1  Check the customer's selected payment method
let paymentMethods = ["Cash", "Credit Card", "Mobile Money"];
let selectedPayment = paymentMethods[0];

if (selectedPayment === "Cash") {
  console.log("Customer will pay with cash.");
} else if (selectedPayment === "Credit Card") {
  console.log("Processing credit card payment.");
} else {
  console.log("Processing mobile payment.");
}

// 2  Check the student's grade
let grades = ["A", "B", "C", "D", "F"];
let studentGrade = grades[1];

if (studentGrade === "A") {
  console.log("Excellent! You got the highest grade.");
} else if (studentGrade === "B") {
  console.log("Very good! Keep working hard.");
} else if (studentGrade === "C") {
  console.log("Good, but you can improve.");
} else {
  console.log("You need to study harder.");
}

// 3 Check the product price
let productPrices = [500, 1200, 2500, 4000];
let selectedPrice = productPrices[2];

if (selectedPrice < 1000) {
  console.log("This product is affordable.");
} else if (selectedPrice <= 3000) {
  console.log("This product has a medium price.");
} else {
  console.log("This is an expensive product.");
}

// 4 Check the number of items in the cart
let cartItems = ["Dress", "Shoes", "Bag", "Watch"];
let numberOfItems = cartItems.length;

if (numberOfItems === 0) {
  console.log("Your shopping cart is empty.");
} else if (numberOfItems <= 3) {
  console.log("You have a few items in your cart.");
} else {
  console.log("You have many items in your shopping cart.");
}

// 5  Check if the customer has enough money to withdraw
let bankBalances = [200, 1500, 5000];
let balance = bankBalances[1];
let withdrawal = 1000;

if (balance < withdrawal) {
  console.log("Insufficient balance.");
} else if (balance === withdrawal) {
  console.log("You can withdraw the exact amount.");
} else {
  console.log("Withdrawal approved.");
}

// 6  Check the user's age group
let ages = [12, 17, 20, 25];
let userAge = ages[2];

if (userAge < 13) {
  console.log("You are a child.");
} else if (userAge < 18) {
  console.log("You are a teenager.");
} else {
  console.log("You are an adult.");
}

// 7 Check today's weather
let weatherConditions = ["Sunny", "Rainy", "Snowy"];
let todayWeather = weatherConditions[1];

if (todayWeather === "Sunny") {
  console.log("It is a good day to go outside.");
} else if (todayWeather === "Rainy") {
  console.log("Take an umbrella with you.");
} else {
  console.log("Wear warm clothes because it is snowy.");
}

// 8  Check the delivery status
let deliveryStatuses = ["Preparing", "On the way", "Delivered"];
let orderStatus = deliveryStatuses[1];

if (orderStatus === "Preparing") {
  console.log("Your order is being prepared.");
} else if (orderStatus === "On the way") {
  console.log("Your order is on the way.");
} else {
  console.log("Your order has been delivered.");
}

// 9  Check the remaining internet data
let internetData = [0.5, 5, 20];
let remainingData = internetData[1];

if (remainingData < 1) {
  console.log("Your internet is almost finished.");
} else if (remainingData <= 10) {
  console.log("You still have some internet data.");
} else {
  console.log("You have plenty of internet data.");
}

// 10 Check the selected food and show its price
let menuItems = ["Burger", "Pizza", "Pasta", "Salad"];
let selectedFood = menuItems[2];

if (selectedFood === "Burger") {
  console.log("Burger costs 350 AFN.");
} else if (selectedFood === "Pizza") {
  console.log("Pizza costs 500 AFN.");
} else if (selectedFood === "Pasta") {
  console.log("Pasta costs 400 AFN.");
} else {
  console.log("Salad costs 250 AFN.");
}

// 11 Check the employee's salary level
let salaries = [15000, 25000, 40000, 60000];
let employeeSalary = salaries[1];

if (employeeSalary < 20000) {
  console.log("This is an entry-level salary.");
} else if (employeeSalary < 40000) {
  console.log("This is a medium-level salary.");
} else {
  console.log("This is a high-level salary.");
}

// 12  Check the customer's age and ticket price
let ticketAges = [8, 16, 25, 65];
let customerAge = ticketAges[2];

if (customerAge < 12) {
  console.log("Child ticket: 150 AFN.");
} else if (customerAge < 60) {
  console.log("Adult ticket: 300 AFN.");
} else {
  console.log("Senior ticket: 200 AFN.");
}

// 13  Check which course the student selected
let courses = ["English", "JavaScript", "Graphic Design", "Computer Basics"];
let selectedCourse = courses[1];

if (selectedCourse === "English") {
  console.log("You selected the English course.");
} else if (selectedCourse === "JavaScript") {
  console.log("You selected the JavaScript course.");
} else if (selectedCourse === "Graphic Design") {
  console.log("You selected the Graphic Design course.");
} else {
  console.log("You selected the Computer Basics course.");
}

// 14  Check if the selected product is available
let products = ["Laptop", "Phone", "Headphones"];
let availableProducts = [true, false, true];
let selectedProduct = products[1];
let isAvailable = availableProducts[1];

if (isAvailable === true) {
  console.log(selectedProduct + " is available.");
} else if (isAvailable === false) {
  console.log(selectedProduct + " is currently out of stock.");
} else {
  console.log("Product availability is unknown.");
}

// 15  Check the user's login status
let loginStatuses = ["Logged in", "Logged out", "Blocked"];
let currentStatus = loginStatuses[0];

if (currentStatus === "Logged in") {
  console.log("Welcome back! You can access your account.");
} else if (currentStatus === "Logged out") {
  console.log("Please log in to continue.");
} else {
  console.log("Your account has been blocked.");
}

// 16 Check the student's exam score
let examScores = [35, 55, 78, 95];
let score = examScores[2];

if (score < 40) {
  console.log("You failed the exam.");
} else if (score < 70) {
  console.log("You passed, but you can improve.");
} else {
  console.log("Excellent exam result!");
}

// 17  Check the passenger's age and ticket price
let passengerAges = [7, 15, 30, 70];
let passengerAge = passengerAges[3];

if (passengerAge < 12) {
  console.log("Child ticket: 50 AFN.");
} else if (passengerAge < 60) {
  console.log("Adult ticket: 100 AFN.");
} else {
  console.log("Senior ticket: 70 AFN.");
}

// 18  Check the selected internet package
let internetPackages = ["5GB", "15GB", "30GB"];
let selectedPackage = internetPackages[2];

if (selectedPackage === "5GB") {
  console.log("5GB package is suitable for light users.");
} else if (selectedPackage === "15GB") {
  console.log("15GB package is suitable for regular users.");
} else {
  console.log("30GB package is suitable for heavy users.");
}

// 19  Check if the selected library book is available
let libraryBooks = ["JavaScript Basics", "HTML & CSS", "React Guide"];
let bookStatus = ["Available", "Borrowed", "Available"];

let selectedBook = libraryBooks[1];
let status = bookStatus[1];

if (status === "Available") {
  console.log(selectedBook + " is available to borrow.");
} else if (status === "Borrowed") {
  console.log(selectedBook + " is currently borrowed.");
} else {
  console.log("The book status is unknown.");
}

// 20  Check the customer's membership type
let membershipTypes = ["Basic", "Silver", "Gold"];
let customerMembership = membershipTypes[2];

if (customerMembership === "Basic") {
  console.log("Basic members receive standard benefits.");
} else if (customerMembership === "Silver") {
  console.log("Silver members receive a 10% discount.");
} else {
  console.log("Gold members receive a 20% discount and free delivery.");
}
