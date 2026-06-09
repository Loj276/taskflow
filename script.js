let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function updateDashboard(){

    const total =
        tasks.length;

    const completed =
        tasks.filter(
            task => task.completed
        ).length;

    const pending =
        tasks.filter(
            task => !task.completed
        ).length;

    document.getElementById(
        "totalTasks"
    ).innerText = total;

    document.getElementById(
        "completedTasks"
    ).innerText = completed;

    document.getElementById(
        "pendingTasks"
    ).innerText = pending;
}

function addTask(){

    const taskInput =
        document.getElementById(
            "taskInput"
        );

    const dueDate =
        document.getElementById(
            "dueDate"
        );

    const priority =
        document.getElementById(
            "priority"
        );

    if(taskInput.value.trim() === ""){
        return;
    }

    tasks.push({

        text: taskInput.value,

        completed:false,

        dueDate: dueDate.value,

        priority: priority.value

    });

    saveTasks();

    renderTasks();

    taskInput.value = "";
    dueDate.value = "";
}

function toggleTask(index){

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();

    renderTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();
}

function renderTasks(filter="all"){

    const taskList =
        document.getElementById(
            "taskList"
        );

    taskList.innerHTML = "";

    let filteredTasks =
        tasks;

    if(filter === "pending"){

        filteredTasks =
            tasks.filter(
                task => !task.completed
            );
    }

    if(filter === "completed"){

        filteredTasks =
            tasks.filter(
                task => task.completed
            );
    }

    filteredTasks.forEach(
        (task,index)=>{

        const li =
            document.createElement(
                "li"
            );

        if(task.completed){

            li.classList.add(
                "completed"
            );
        }

        let priorityClass =
            "";

        if(task.priority === "Alta"){
            priorityClass =
                "priority-alta";
        }

        if(task.priority === "Média"){
            priorityClass =
                "priority-media";
        }

        if(task.priority === "Baixa"){
            priorityClass =
                "priority-baixa";
        }

        li.innerHTML = `

        <div class="task-info">

            <strong>
                ${task.text}
            </strong>

            <p class="${priorityClass}">
                Prioridade:
                ${task.priority}
            </p>

            <p>
                📅
                ${
                    task.dueDate ||
                    "Sem vencimento"
                }
            </p>

        </div>

        <div class="actions">

            <button
            class="complete-btn"
            onclick="toggleTask(${index})">
                ✓
            </button>

            <button
            class="delete-btn"
            onclick="deleteTask(${index})">
                🗑
            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

    updateDashboard();
}

function filterTasks(type){

    renderTasks(type);
}

renderTasks();