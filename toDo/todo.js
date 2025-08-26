const fs = require('fs');
const filePath = './todo.json';

const command = process.argv[2];
const task = process.argv[3];

const loadTask = () => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const data = dataBuffer.toString();
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

const saveTasks = (tasks) => {
    const dataJSON = JSON.stringify(tasks);
    fs.writeFileSync(filePath, dataJSON);
}

const addTask = (task) => {
    const tasks = loadTask();
    tasks.push(task);
    saveTasks(tasks);
    console.log(`Added task: "${task}"`);
}

const listTasks = () => {
    const tasks = loadTask();
    if(tasks.length === 0){
        console.log('No tasks found.');
    } else {
        console.log('Your tasks:');
        tasks.forEach((task, index) => {
            console.log(`${index + 1}. ${task}`);
        });
    }
}

const removeTask = (index) => {
    let tasks = loadTask();
    if(tasks.length === 0){
        console.log('No tasks to remove.');
        return;
    } else{
        if(index < 1 || index > tasks.length){
            console.log('Invalid task number.');
            return;
        }
        const removedTask = tasks.splice(index - 1, 1);
        saveTasks(tasks);
        console.log(`Removed task: "${removedTask}"`);
    }
}

if(command === 'add'){
    addTask(task);
} else if(command === 'list'){
    listTasks();
} else if(command ==='remove'){
    removeTask(task);
} else{
    console.log('Unknown command. Use "add", "list", or "remove".');
}