/* FORM VALIDATION */
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let msg = document.getElementById("formMsg");

  if(name === "" || email === ""){
    msg.textContent = "All fields are required!";
    msg.style.color = "red";
  } else {
    msg.textContent = "Form submitted successfully!";
    msg.style.color = "green";
  }
});

/* TODO WITH LOCAL STORAGE */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
displayTasks();

function addTask(){
  let input = document.getElementById("taskInput");
  tasks.push(input.value);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  input.value = "";
  displayTasks();
}

function displayTasks(){
  let list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    list.innerHTML += `<li>${task} 
      <button onclick="deleteTask(${index})">X</button></li>`;
  });
}

function deleteTask(index){
  tasks.splice(index,1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

/* QUIZ */
document.getElementById("question").textContent =
  "Which language is used for web structure?";

function checkAnswer(ans){
  document.getElementById("quizResult").textContent =
    ans === "a" ? "Correct!" : "Wrong Answer";
}

/* API FETCH */
function getJoke(){
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke").textContent =
        data.setup + " - " + data.punchline;
    });
}

/* PRODUCT FILTER */
function filterProducts(type){
  let items = document.querySelectorAll(".product");
  items.forEach(item => {
    item.style.display =
      type === "all" || item.dataset.price === type
      ? "block"
      : "none";
  });
}