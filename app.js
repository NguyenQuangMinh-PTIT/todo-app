const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', function() {
    const text = taskInput.value.trim();
    if (text !== '') {
        const li = document.createElement('li');
        li.textContent = text;
        taskList.appendChild(li);
        taskInput.value = ''; // Xóa input sau khi thêm
    }
});
addBtn.addEventListener('click', function() {
    const text = taskInput.value.trim();
    if (text !== '') {
        const li = document.createElement('li');
        
        const span = document.createElement('span');
        span.textContent = text + " ";
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "[X]";
        deleteBtn.addEventListener('click', function() {
            li.remove(); // Xóa task
        });
        
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
        taskInput.value = '';
    }
});