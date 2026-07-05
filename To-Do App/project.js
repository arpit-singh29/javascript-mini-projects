// // // *** To Do App.............


const input = document.querySelector("input");
const btn = document.querySelector("button");
const ul = document.querySelector("ul");

// Checking the localStorage....
let tasks = localStorage.getItem("tasks");

if (tasks === null){
    tasks = [];
}
else{
    tasks = JSON.parse(tasks);
}

function createTask(taskText){
    let li = document.createElement("li");
    li.innerText = taskText;
    ul.append(li);

    // Creating a delete button....
    let del = document.createElement("button");
    del.innerText = "Delete";
    li.append(del);

    // When user click the delete button it removes the whole <li> tag....
    del.addEventListener("click", () => {
        li.remove();

        tasks = tasks.filter(data => data !== taskText);
        localStorage.setItem("tasks", JSON.stringify(tasks));
    });
}

for (let task of tasks){
    createTask(task);
}

btn.addEventListener("click", () => {
    // This takes the input value....
    createTask(input.value);

    // pushing and setting tasks also storing it in String form....
    tasks.push(input.value);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // clears the previous input....
    input.value = "";
});