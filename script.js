// 1. Select HTML elements
let heading = document.getElementById("heading");

let description = document.getElementById("description");

let changeText = document.getElementById("changeText");

let changeColor = document.getElementById("changeColor");

let showAlert = document.getElementById("showAlert");

let addTask = document.getElementById("addTask");

let taskInput = document.getElementById("taskInput");

let taskList = document.getElementById("taskList");

let hideText = document.getElementById("hideText");


// 2. Change heading text
changeText.addEventListener("click", function() {

    heading.innerText = "DOM Manipulation Successfully!";

});


// 3. Change background color
changeColor.addEventListener("click", function() {

    document.body.style.backgroundColor = "lightblue";

});


// 4. Show alert
showAlert.addEventListener("click", function() {

    alert("Welcome to JavaScript DOM!");

});


// 5. Add new task
addTask.addEventListener("click", function() {

    let task = taskInput.value;

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerText = task;

    taskList.appendChild(li);

    taskInput.value = "";

});


// 6. Hide description
hideText.addEventListener("click", function() {

    description.style.display = "none";

});