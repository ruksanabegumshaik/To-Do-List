const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', () => {
    const task = taskInput.value;
    if (task) {
        addTask(task);
        taskInput.value = '';
    }
});

function addTask(task) {
    const li = document.createElement('li');
    li.innerHTML = `<span>${task}</span><i class="fas fa-trash delete-btn"></i>`;
    taskList.appendChild(li);
    
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });
}
