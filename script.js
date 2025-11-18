// Add localStorage
let tasks = [];

const inputElement = document.querySelector('.input-task');

document.querySelector('.add-button').addEventListener('click', () => {
  const task = inputElement.value;
  tasks.push(task);
  console.log(tasks)
  inputElement.value = '';

  renderTodoList();
});


function renderTodoList() {
  document.querySelector('.tasks-container').innerHTML = '';
  tasks.forEach((todo) => {
    document.querySelector('.tasks-container').innerHTML += `
      <div class="display-task">
        <div class="task-name">${todo}</div>
        <button class="delete-button">Delete</button>
      </div>
    `;
  });

  const btn = document.querySelectorAll('.delete-button')
  btn.forEach((deleteButton, index) => {
    deleteButton.addEventListener('click', () => {
      tasks.splice(index, 1)
      renderTodoList();
      console.log('deleted!');
    });
  });
}

