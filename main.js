document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('add-task-form');
    const taskList = document.getElementById('tasks');
 
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('task-title').value;
        const description = document.getElementById('task-description').value;
        const image = document.getElementById('task-image').value;
        const video = document.getElementById('task-video').value;
 
        addTask(title, description, image, video);
        taskForm.reset();
    });
 
    function addTask(title, description, image, video) {
        const taskItem = document.createElement('li');
        taskItem.innerHTML = `
            <h3>${title}</h3>
            <p>${description}</p>
            ${image ? `<img src="${image}" alt="Task Image">` : ''}
            ${video ? `<iframe src="https://www.youtube.com/embed/${getVideoId(video)}" frameborder="0" allowfullscreen></iframe>` : ''}
            <button>Delete</button>
        `;
 
        taskItem.querySelector('button').addEventListener('click', () => {
            taskList.removeChild(taskItem);
        });
 
        taskList.appendChild(taskItem);
    }
 
    function getVideoId(url) {
        const regex = /[?&]v=([^&#]*)/;
        const match = url.match(regex);
        return match ? match[1] : null;
    }
});