// References to HTML elements
const pendingTasksList = document.getElementById('pendingTasks');
const completedTasksList = document.getElementById('completedTasks');
const newTaskInput = document.getElementById('newTask');

// Add Task
function addTask() {
  const taskText = newTaskInput.value.trim();
  if (!taskText) return alert('Please enter a task!');

  const task = {
    text: taskText,
    createdAt: new Date().toLocaleString()
  };

  createTaskElement(task, false); // false = pending
  newTaskInput.value = '';
}

// Create Task Element
function createTaskElement(task, completed) {
  const li = document.createElement('li');
  li.innerHTML = `
    <span>${task.text} <br><small>Added: ${task.createdAt}</small></span>
    <div>
      <button class="task-btn" onclick="editTask(this)">Edit</button>
      <button class="task-btn" onclick="deleteTask(this)">Delete</button>
      ${!completed ? '<button class="task-btn" onclick="completeTask(this)">Complete</button>' : ''}
      ${completed ? `<small>Completed: ${new Date().toLocaleString()}</small>` : ''}
    </div>
  `;

  if (completed) {
    completedTasksList.appendChild(li);
  } else {
    pendingTasksList.appendChild(li);
  }
}

// Delete Task
function deleteTask(button) {
  const li = button.parentElement.parentElement;
  li.remove();
}

// Edit Task
function editTask(button) {
  const li = button.parentElement.parentElement;
  const currentText = li.querySelector('span').firstChild.textContent;
  const newText = prompt('Edit Task:', currentText);
  if (newText) {
    li.querySelector('span').firstChild.textContent = newText;
  }
}

// Complete Task
function completeTask(button) {
  const li = button.parentElement.parentElement;
  const taskText = li.querySelector('span').firstChild.textContent;
  const createdAt = li.querySelector('span small').textContent.replace('Added: ', '');

  li.remove();
  createTaskElement({ text: taskText, createdAt }, true);
}