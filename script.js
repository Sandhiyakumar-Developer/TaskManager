const btn = document.querySelector("#btn");
const Add_Task = document.querySelector("#Add_Task")
const bar = document.querySelector("#bar");

btn.addEventListener("click", () => {
    Add_Task.style.display = "block"
})
bar.addEventListener("click", () => {
    Add_Task.style.display = "none"
})

const cancelBtn = document.querySelector("#cancelBtn");
const form = document.querySelector("form");
const taskForm = document.querySelector("#taskForm");

cancelBtn.addEventListener("click", () => {
    taskForm.reset()

    nameError.textContent = "";
    descriptionError.textContent = "";
    assignedToError.textContent = "";
    priorityError.textContent = "";
    statusError.textContent = "";
    dateError.textContent = "";

    editIndex = null;

    document.querySelector("#add").textContent = "Add Task"

})

// get the form elements

const Task = document.querySelector("#Task");
const textarea = document.querySelector("#textarea");
const assigned = document.querySelector("#assigned");
const priority = document.querySelector("#Priority")
const status = document.querySelector("#status");
const date = document.querySelector("#date");

const nameError = document.querySelector("#nameError");
const descriptionError = document.querySelector("#descriptionError");
const assignedToError = document.querySelector("#assignedToError");
const priorityError = document.querySelector("#priorityError");
const statusError = document.querySelector("#statusError");
const dateError = document.querySelector("#dateError");
const newList = document.querySelector("#newList");
const search = document.querySelector("#search");

// array
const newTask = JSON.parse(localStorage.getItem("taskList")) || [];
console.log(newTask)

let editIndex = null;

// handle the validation
const isValidate = () => {
    const errors = {};

    if (!Task.value.trim()) {
        errors.title = "Name Required";
    }

    if (!textarea.value.trim()) {
        errors.description = "Discription Required"
    }

    if (!assigned.value) {
        errors.assigned = "Assigned name Required"
    }

    if (!priority.value) {
        errors.priority = "Priority Required"
    }

    if (!status.value) {
        errors.status = "Status Required"
    }

    if (!date.value) {
        errors.date = "Due date is Required"
    }

    return errors;
}

function renderTask(tasksToRender = newTask) {
    newList.innerHTML = ""

    tasksToRender.forEach((user) => {
        const index = newTask.indexOf(user);
        const div = document.createElement('div');
        div.classList.add("user-card");
        const title = document.createElement('h3');
        title.textContent = user.name
        div.appendChild(title)

        const descriptionWrapper = document.createElement("div");

        const descriptionText = document.createElement("p");
        descriptionText.classList.add("description-text");
        descriptionText.textContent = user.description;

        const readMore = document.createElement("button");
        readMore.textContent = "...";
        readMore.classList.add("read-more");

        readMore.addEventListener("click", () => {

            descriptionText.classList.toggle("expanded");

            if (descriptionText.classList.contains("expanded")) {
                readMore.textContent = "Show less";
            } else {
                readMore.textContent = "...";
            }

        });

        descriptionWrapper.appendChild(descriptionText);
        descriptionWrapper.appendChild(readMore);

        div.appendChild(descriptionWrapper);

        const assignedText = document.createElement('h6')
        assignedText.textContent = user.assignedPerson
        div.appendChild(assignedText)
        console.log(assignedText)
        const priorityText = document.createElement('h6');
        priorityText.textContent = user.priority
        priorityText.classList.add("priority-badge");
        priorityText.classList.add(user.priority);
        div.appendChild(priorityText)
        const statusText = document.createElement('h6');
        statusText.textContent = user.status
        statusText.classList.add("status-badge");

        statusText.classList.add(
            user.status.replace(" ", "-")
        );

        div.appendChild(statusText)
        const dateText = document.createElement('h6');
        dateText.textContent = user.date
        div.appendChild(dateText)

        const divbtn = document.createElement('div');
        const btnUpdated = document.createElement('button');
        btnUpdated.classList.add("update")
        btnUpdated.textContent = "update";
        div.appendChild(btnUpdated)
        btnUpdated.addEventListener("click", () => {
            editIndex = index;
            const user = newTask[index];

            Task.value = user.name
            textarea.value = user.description
            assigned.value = user.assignedPerson
            priority.value = user.priority
            status.value = user.status
            date.value = user.date
            document.querySelector("#add").textContent = "Update Task"
            Add_Task.style.display = "block"

        });
        divbtn.appendChild(btnUpdated)

        const btnDelete = document.createElement('button');
        btnDelete.classList.add("delete-btn")
        btnDelete.textContent = "Delete";
        div.appendChild(btnDelete)

        btnDelete.addEventListener("click", () => {
            newTask.splice(index, 1);
            localStorage.setItem("taskList", JSON.stringify(newTask));
            renderTask();
        });

        divbtn.appendChild(btnDelete)
        div.appendChild(divbtn)
        // div.textContent = ${user.name} ${user.description} ${user.assigned} ${user.priority} ${user.status} ${user.date}
        newList.appendChild(div);
    });

    updateTaskSummary();

    function CompletionPercentage(tasksArray) {
        if (tasksArray.length === 0) {
            return 0;
        }
        const completedTask = tasksArray.filter(fil => fil.status == 'Completed')
        console.log(completedTask)

        const percentage = (completedTask.length / tasksArray.length) * 100
        console.log(percentage)
        return Math.round(percentage)
        // console.log(percentage)

    }

    function updateProgressBar() {
        const percentage = CompletionPercentage(newTask);
        const percent = document.querySelector("#percent")
        if (percent)
            percent.textContent = `${percentage}% completed`
    }
    updateProgressBar()
}


function updateTaskSummary() {

    const total = newTask.length;

    const completed = newTask.filter(
        task => task.status === "Completed"
    ).length;

    const inProgress = newTask.filter(
        task => task.status === "In Progress"
    ).length;

    const pending = newTask.filter(
        task => task.status === "Pending"
    ).length;



    // Percentage
    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);


    document.querySelector("#completionPercent").textContent =
        percentage + "%";

    document.querySelector("#completedCount").textContent =
        completed;

    document.querySelector("#inProgressCount").textContent =
        inProgress;

    document.querySelector("#pendingCount").textContent =
        pending;

    document.querySelector("#totalCount").textContent =
        total;

    document.querySelector("#totalTasks").textContent = total;
    document.querySelector("#pendingTasks").textContent = pending;
    document.querySelector("#inProgressTasks").textContent = inProgress;
    document.querySelector("#completedTasks").textContent = completed;

    //donut chart
    const completedAngle = total === 0
        ? 0
        : (completed / total) * 100;

    const inProgressAngle = total === 0
        ? 0
        : (inProgress / total) * 100;

    const completedEnd = completedAngle;
    const progressEnd = completedAngle + inProgressAngle;

    document.querySelector(".donut-chart").style.background =
        `conic-gradient(
            #16c784 0% ${completedEnd}%,
            #3185f5 ${completedEnd}% ${progressEnd}%,
            #ffc533 ${progressEnd}% 100%
        )`;

}


search.addEventListener("input", () => {
    const searchText = search.value.trim().toLowerCase();
    const filteredTasks = newTask.filter((task) => task.name.toLowerCase().includes(searchText) || task.assignedPerson.toLowerCase().includes(searchText));
    renderTask(filteredTasks)
})

renderTask()

const handleSubmit = (e) => {
    e.preventDefault()

    const validationErrors = isValidate();

    nameError.textContent = validationErrors.title || "";
    descriptionError.textContent = validationErrors.description || "";
    assignedToError.textContent = validationErrors.assigned || "";
    priorityError.textContent = validationErrors.priority || "";
    statusError.textContent = validationErrors.status || "";
    dateError.textContent = validationErrors.date || "";

    if (Object.keys(validationErrors).length > 0) {
        return;
    }

    const list = {
        name: Task.value.trim(),
        description: textarea.value.trim(),
        assignedPerson: assigned.value,
        priority: priority.value,
        status: status.value,
        date: date.value
    }
    console.log(list)

    if (editIndex === null) {
        newTask.push(list)
    } else {
        newTask[editIndex] = list;
    }

    localStorage.setItem('taskList', JSON.stringify(newTask))
    // const items = localStorage.getItem('myUserList')
    // console.log('After getting the items', items)

    renderTask();
    taskForm.reset();
    console.log(newTask)
    editIndex = null;

    document.querySelector("#add").textContent = "Add Task"
    Add_Task.style.display = "none";
}

form.addEventListener("submit", (e) => handleSubmit(e))
