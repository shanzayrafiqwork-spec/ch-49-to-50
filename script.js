//  chapter 49 to 52

// question 01 

let name = prompt("Enter your Name:");
let email = prompt("Enter your Email:");
let password = prompt("Enter your Password:");

document.write("<h3>Form Data:</h3>");
document.write("Name: " + name + "<br>");
document.write("Email: " + email + "<br>");
document.write("Password: " + password + "<br>");

///  question  02 

let shortText = "This is a amazing product...";
let fullText = "This is a amazing product. It has many features. Available in multiple colors. Price is Rs.2000. Free delivery all over Pakistan!";

let isShort = true;

document.write("<p id='text'>" + shortText + "</p>");
document.write("<button onclick='readMore()'>Read More</button>");

function readMore() {
  let text = document.getElementById("text");
  let btn = document.querySelector("button");

  if (isShort) {
    text.innerHTML = fullText;
    btn.innerHTML = "Read Less";
    isShort = false;
  } else {
    text.innerHTML = shortText;
    btn.innerHTML = "Read More";
    isShort = true;
  }
}

///  question  03  

let students = [];

function addStudent() {
  let name = prompt("Enter Student Name:");
  let age = prompt("Enter Student Age:");
  let sClass = prompt("Enter Student Class:");

  students.push({ name, age, sClass });
  showTable();
}

function showTable() {
  let html = "<table border='1'>";
  html += "<tr><th>Name</th><th>Age</th><th>Class</th><th>Action</th></tr>";

  for (let i = 0; i < students.length; i++) {
    html += "<tr>";
    html += "<td>" + students[i].name + "</td>";
    html += "<td>" + students[i].age + "</td>";
    html += "<td>" + students[i].sClass + "</td>";
    html += "<td>";
    html += "<button onclick='deleteStudent(" + i + ")'>Delete</button> ";
    html += "<button onclick='editStudent(" + i + ")'>Edit</button>";
    html += "</td>";
    html += "</tr>";
  }

  html += "</table>";
  html += "<br><button onclick='addStudent()'>Add Student</button>";

  document.body.innerHTML = html;
}

function deleteStudent(i) {
  students.splice(i, 1);
  showTable();
}

function editStudent(i) {
  students[i].name = prompt("Edit Name:", students[i].name);
  students[i].age = prompt("Edit Age:", students[i].age);
  students[i].sClass = prompt("Edit Class:", students[i].sClass);
  showTable();
}

addStudent();