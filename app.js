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