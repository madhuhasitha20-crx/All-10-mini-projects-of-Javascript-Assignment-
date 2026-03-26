// Student Object
let student = {
  name: "Rahul",
  maths: 78,
  science: 85,
  english: 90
};

// Display student details initially
document.getElementById("studentName").textContent = student.name;
document.getElementById("maths").textContent = student.maths;
document.getElementById("science").textContent = student.science;
document.getElementById("english").textContent = student.english;

// Function to calculate total marks
function calculateTotal(student) {
  return student.maths + student.science + student.english;
}

// Function to calculate average marks
function calculateAverage(student) {
  let total = calculateTotal(student);
  return total / 3;
}

// Function to determine grade
function calculateGrade(avg) {
  if (avg >= 80) {
    return "Grade A";
  } else if (avg >= 60) {
    return "Grade B";
  } else {
    return "Grade C";
  }
}

// Function to generate report
function generateReport() {
  let total = calculateTotal(student);
  let average = calculateAverage(student);
  let grade = calculateGrade(average);

  document.getElementById("totalMarks").textContent = total;
  document.getElementById("averageMarks").textContent = average.toFixed(2);
  document.getElementById("grade").textContent = grade;
}