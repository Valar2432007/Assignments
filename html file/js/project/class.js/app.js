<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>My To-Do App</title>

<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:Arial,sans-serif;
}

body{
    background:#f4f4f4;
    display:flex;
    justify-content:center;
    align-items:center;
    min-height:100vh;
}

.container{
    width:700px;
    background:white;
    padding:20px;
    border-radius:10px;
    box-shadow:0 0 10px rgba(0,0,0,0.2);
}

h1{
    text-align:center;
    margin-bottom:20px;
}

.input-box{
    display:flex;
    gap:10px;
}

input{
    flex:1;
    padding:10px;
    font-size:16px;
}

button{
    padding:10px 15px;
    cursor:pointer;
    border:none;
    border-radius:5px;
}

.add-btn{
    background:green;
    color:white;
}

ul{
    list-style:none;
    margin-top:20px;
}

li{
    display:flex;
    justify-content:space-between;
    align-items:center;
    background:#eee;
    padding:12px;
    margin-bottom:10px;
    border-radius:5px;
}

.completed{
    text-decoration:line-through;
    color:gray;
}

.actions button{
    margin-left:5px;
}

.edit{
    background:orange;
    color:white;
}

.done{
    background:green;
    color:white;
}

.delete{
    background:red;
    color:white;
}
</style>
</head>
<body>

<div class="container">
    <h1>My To-Do App</h1>

    <div class="input-box">
        <input type="text" id="taskInput" placeholder="Enter Task">
        <button class="add-btn" onclick="addTask()">Add</button>
    </div>

    <ul id="taskList"></ul>
</div>

<script>

function addTask(){

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if(task === ""){
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>

        <div class="actions">
            <button class="edit">Edit</button>
            <button class="done">✓</button>
            <button class="delete">X</button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    // Complete
    li.querySelector(".done").addEventListener("click",function(){
        li.querySelector("span").classList.toggle("completed");
    });

    // Delete
    li.querySelector(".delete").addEventListener("click",function(){
        li.remove();
    });

    // Edit
    li.querySelector(".edit").addEventListener("click",function(){

        let span = li.querySelector("span");

        let newTask = prompt("Edit Task", span.innerText);

        if(newTask !== null && newTask.trim() !== ""){
            span.innerText = newTask;
        }
    });
}

</script>

</body>
</html>