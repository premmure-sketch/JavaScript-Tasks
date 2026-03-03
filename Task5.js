let subjects = ["Math", "Science", "English", "History", "Computer"];
 
let index = prompt("Enter an index number (0 to 4):");
 
if (index >= 0 && index < subjects.length) {
  console.log("Selected subject:", subjects[index]);
} else {
  console.log("Invalid index!");
}
 