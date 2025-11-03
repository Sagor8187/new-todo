let inputdata = document.getElementById("taskInput");
let addbuttons = document.getElementById("addBtn");
let showdata = document.getElementById("taskList");

addbuttons.addEventListener("click", addtask);

function addtask() {
  let trimdata = inputdata.value.trim();


  if (trimdata === "") {
    alert("Please add a task");
    return;
  }


  let outputdata = document.createElement("li");
  outputdata.textContent = trimdata;

  let deletebtn = document.createElement("button");
  deletebtn.textContent = "Delete";
  deletebtn.classList.add("delete-btn");

  deletebtn.addEventListener("click", () => {
    outputdata.remove();
  });

  outputdata.addEventListener("click", () => {
    outputdata.classList.toggle("completed");
  });

  outputdata.appendChild(deletebtn);
  showdata.appendChild(outputdata);
  inputdata.value = ""; 
}
