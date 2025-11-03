// Student Directory App - Thales
// I did it with the help of a friend and AI

// getting HTML elements
let form = document.getElementById("studentForm");
let nameInput = document.getElementById("name");
let gradeInput = document.getElementById("grade");
let main = document.getElementById("students");
let averageText = document.getElementById("average");
let saveBtn = document.getElementById("saveBtn");

// list of students and a Set to avoid duplicates
let students = [];
let studentNames = new Set();

// when form is submitted
form.addEventListener("submit", function(e){
  e.preventDefault();

  let name = nameInput.value.trim();
  let grade = parseFloat(gradeInput.value);

  // basic validation
  if(name === "" || isNaN(grade)){
    alert("Please fill out both fields!");
    return;
  }

  // check duplicates
  if(studentNames.has(name.toLowerCase())){
    alert("This student already exists!");
    return;
  }

  // add new student
  students.push({name: name, grade: grade});
  studentNames.add(name.toLowerCase());

  // show on screen
  showStudents();

  // update average grade
  updateAverage();

  // clear inputs
  nameInput.value = "";
  gradeInput.value = "";
});

// show all students on the page
function showStudents(){
  main.innerHTML = ""; // clear before showing again
  for(let s of students){
    let div = document.createElement("div");
    div.classList.add("student-card");
    div.innerText = s.name + " - Grade: " + s.grade;
    main.appendChild(div);
  }
}

// calculate average grade
function updateAverage(){
  if(students.length === 0){
    averageText.textContent = "Average Grade: -";
    return;
  }

  let total = 0;
  for(let s of students){
    total += s.grade;
  }
  let avg = total / students.length;
  averageText.textContent = "Average Grade: " + avg.toFixed(2);
}

// save students to localStorage
saveBtn.addEventListener("click", function(){
  localStorage.setItem("students", JSON.stringify(students));
  alert("Students saved to localStorage!");
});

// load data when the page starts
window.addEventListener("load", function(){
  let saved = localStorage.getItem("students");
  if(saved){
    students = JSON.parse(saved);
    for(let s of students){
      studentNames.add(s.name.toLowerCase());
    }
    showStudents();
    updateAverage();
  }

  // also fetch API users
  getUsers();
});

// fetch users from API using async/await
async function getUsers(){
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/users");
    let users = await res.json();

    let list = document.getElementById("userList");
    let count = document.getElementById("userCount");
    count.textContent = "Total users fetched: " + users.length;

    users.forEach(u => {
      let li = document.createElement("li");
      li.textContent = u.username;
      list.appendChild(li);
    });

  } catch (error){
    console.log("Error fetching users:", error);
  }
}


