function task1(){
  //  Create an array with at least 5 items
let shoppingList = ["Rice", "Beans", "Milk", "Bread", "Eggs"];

//  Add a new item to the end of the list
shoppingList.push("Butter");

//  Remove the first item from the list
shoppingList.shift(); // removes "Rice"

// Display the total number of items
console.log(`Total items: ${shoppingList.length}`);

// Loop through the list and print each item with its position
console.log("Shopping List Items:");
shoppingList.forEach((item, index) => {
  console.log(`${index + 1}. ${item}`);
});

// ⚡ Challenge: formatList function
function formatList(list) {
  if (!Array.isArray(list)) {
    throw new Error("Input must be an array.");
  }
  // Create a numbered string with each item on its own line
  return list.map((item, index) => `${index + 1}. ${item}`).join("\n");
}

// Example usage:
console.log("\nFormatted List:\n" + formatList(shoppingList));
    
}


function task2(){
   // Store grades in an array
const grades = [78, 92, 45, 67, 89, 53, 38, 100];

//  Function to calculate the average grade
function getAverage(grades) {
  if (!Array.isArray(grades) || grades.length === 0) {
    throw new Error("Grades must be a non-empty array.");
  }
  let total = 0;
  for (let i = 0; i < grades.length; i++) {
    total += grades[i];
  }
  return total / grades.length;
}

//  Function to find the highest grade
function getHighest(grades) {
  if (!Array.isArray(grades) || grades.length === 0) {
    throw new Error("Grades must be a non-empty array.");
  }
  let highest = grades[0];
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] > highest) {
      highest = grades[i];
    }
  }
  return highest;
}

// Function to find the lowest grade
function getLowest(grades) {
  if (!Array.isArray(grades) || grades.length === 0) {
    throw new Error("Grades must be a non-empty array.");
  }
  let lowest = grades[0];
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] < lowest) {
      lowest = grades[i];
    }
  }
  return lowest;
}

// Challenge: Function to calculate pass rate
function getPassRate(grades) {
  if (!Array.isArray(grades) || grades.length === 0) {
    throw new Error("Grades must be a non-empty array.");
  }
  let passCount = 0;
  for (let i = 0; i < grades.length; i++) {
    if (grades[i] >= 50) {
      passCount++;
    }
  }
  const percentage = (passCount / grades.length) * 100;
  return percentage.toFixed(2) + "%";
}

// ===== Example Usage =====
console.log("Grades:", grades.join(", "));
console.log("Average Grade:", getAverage(grades).toFixed(2));
console.log("Highest Grade:", getHighest(grades));
console.log("Lowest Grade:", getLowest(grades));
console.log("Pass Rate:", getPassRate(grades));

  
}

function task3(){
//  Create two arrays: movie names and ratings
const movies = ["Inception", "Interstellar", "The Dark Knight", "Memento"];
const ratings = [9.0, 8.6, 9.1, 8.4];

//  Function to add a new movie with its rating
function addMovie(movie, rating) {
  if (typeof movie !== "string" || movie.trim() === "") {
    throw new Error("Movie name must be a non-empty string.");
  }
  if (typeof rating !== "number" || rating < 0 || rating > 10) {
    throw new Error("Rating must be a number between 0 and 10.");
  }
  movies.push(movie);
  ratings.push(rating);
}

//  Function to calculate the average rating
function getAverageRating() {
  if (ratings.length === 0) return 0;
  let total = 0;
  for (let i = 0; i < ratings.length; i++) {
    total += ratings[i];
  }
  return total / ratings.length;
}

//  Function to find the highest-rated movie
function getTopMovie() {
  if (movies.length === 0) return null;
  let highestIndex = 0;
  for (let i = 1; i < ratings.length; i++) {
    if (ratings[i] > ratings[highestIndex]) {
      highestIndex = i;
    }
  }
  return `${movies[highestIndex]} (${ratings[highestIndex]})`;
}

//  Print a summary of all movies with their ratings
function printSummary() {
  console.log("=== Movie Ratings Summary ===");
  for (let i = 0; i < movies.length; i++) {
    console.log(`${i + 1}. ${movies[i]} - Rating: ${ratings[i]}`);
  }
  console.log(`Average Rating: ${getAverageRating().toFixed(2)}`);
  console.log(`Top Movie: ${getTopMovie()}`);
}

//  Challenge: Sort movies by rating (highest → lowest) and display
function getSortedMovies() {
  // Create an array of objects to pair movies with ratings
  const combined = movies.map((m, i) => ({ movie: m, rating: ratings[i] }));
  // Sort descending by rating
  combined.sort((a, b) => b.rating - a.rating);
  return combined;
}

try {
  addMovie("Tenet", 7.8);
  addMovie("Dunkirk", 8.0);

  printSummary();

  console.log("\n=== Movies Sorted by Rating ===");
  const sorted = getSortedMovies();
  sorted.forEach((entry, index) =>
    console.log(`${index + 1}. ${entry.movie} - Rating: ${entry.rating}`)
  );
} catch (err) {
  console.error("Error:", err.message);
}

  
}





function task4(){
    // Student Grades Management System

// Arrays to store student data
const students = [];   // names
const grades   = [];   // numeric grades


 // Add Student
function addStudent(name, grade) {
  if (typeof name !== "string" || name.trim() === "") {
    throw new Error("Name must be a non-empty string.");
  }
  if (typeof grade !== "number" || grade < 0 || grade > 100) {
    throw new Error("Grade must be a number between 0 and 100.");
  }
  students.push(name);
  grades.push(grade);
}


 // Calculate Average Grade
function calculateAverage() {
  if (grades.length === 0) return 0;
  let total = 0;
  for (let i = 0; i < grades.length; i++) {
    total += grades[i];
  }
  return total / grades.length;
}


 // Find Top & Bottom Student

function findTopStudent() {
  if (grades.length === 0) return null;
  let topIndex = 0;
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] > grades[topIndex]) topIndex = i;
  }
  return { name: students[topIndex], grade: grades[topIndex] };
}

function findBottomStudent() {
  if (grades.length === 0) return null;
  let bottomIndex = 0;
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] < grades[bottomIndex]) bottomIndex = i;
  }
  return { name: students[bottomIndex], grade: grades[bottomIndex] };
}


// Grade Categorizer – letter grades

function getLetterGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}


 // Report Generate
function generateReport() {
  if (students.length === 0) {
    console.log("No students in the system.");
    return;
  }

  console.log("CLASS REPORT ");
  for (let i = 0; i < students.length; i++) {
    const letter = getLetterGrade(grades[i]);
    console.log(
      `${i + 1}. ${students[i]} - Grade: ${grades[i]} - Letter: ${letter}`
    );
  }

  const average = calculateAverage();
  const top = findTopStudent();
  const bottom = findBottomStudent();

  console.log("----");
  console.log(`Class Average: ${average.toFixed(2)}`);
  console.log(`Top Student: ${top.name} (${top.grade})`);
  console.log(`Lowest Student: ${bottom.name} (${bottom.grade})`);
  console.log("===");
}


try {
  addStudent("Alice", 95);
  addStudent("Bob", 82);
  addStudent("Charlie", 67);
  addStudent("Diana", 54);
  addStudent("Ethan", 88);

  generateReport();
} catch (err) {
  console.error("Error:", err.message);
}

}




