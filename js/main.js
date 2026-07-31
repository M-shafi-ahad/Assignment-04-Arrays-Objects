// JavaScript Assignment - Arrays & Objects
// 
console.log("Q1. Array")
var colors = ["Red", "Blue", "Green", "Yellow"];
// Print the first color.
console.log(colors[0]);
// Print the last color.
console.log(colors[colors.length-1])
// Change "Blue" to "Black".
colors.splice(1 , 1 , "Black");
console.log(colors);
// Print the updated array.


// Q2. Object
var student = {
    name: "Ali",
    age: 20,
    city: "Karachi"
};
// Print the student's name.
console.log(student.name);
// Print the city.
console.log(student.city);
// Change the city to "Lahore".
student.city = "lahore";
// Print the updated object.
console.log(student.city)

// Q3. Array of Objects
var students = [
    {
        name: "Ali",
        marks: 70,
        atten: true
    },
    {
        name: "Ahmed",
        marks: 50,
        atten: false
    },
    {
        name: "Zubair",
        marks: 90,
        atten: true
    }
];
// Print Ali's marks.
console.log(students[0].marks);
// Print Ahmed's attendance.
console.log(students[1].atten);
// Change Zubair's marks to 95.
students[2].marks = "95"
// Change Ahmed's attendance to true.
students[1].atten = "true";
console.log(students);

// Q4. Loop
console.log("Q4. Loop");
// Using the same students array:
// Print all student names using a for loop.
// Print all student marks using a for loop.

for (var i = 0; i < students.length ; i++){
  console.log(students[i].name + " - "+
   students[i].marks + "- "+
   students[i].atten 
  )
}      




