import './style.css'

const inputTask = document.querySelector('.task-add')
const button = document.querySelector('.add-task')
const taskList = document.querySelector('.tasks-list')
let br = document.createElement('br')

function addTask (){
const arrayInput = []
inputTask.addEventListener("input",(event) => {

  const input = event.target.value
  arrayInput.push(input)
}

)

button.addEventListener("click", (e) => {
  e.preventDefault()
  const inputFinal = arrayInput[arrayInput.length - 1];
    taskList.appendChild(br)
  taskList.insertAdjacentHTML("beforeend",`<div class="task-item">

            <input type="checkbox" />
            <label id="textTask" for="tasks">${inputFinal}</label>
            <button class="delete-task">Delete</button>
          </div>` )

})
}

function deleteTask(){
  const list = document.querySelector(".tasks-list");

list.addEventListener("click", (e) => {
  if (e.target.matches(".delete-task")) {
    const item = e.target.closest(".task-item");
    if (item) {
      br.remove()
      item.remove();}
  }
});
 
}

addTask()
deleteTask()


