const inputBox= document.getElementById("input-box");
const listcontainer = document.getElementById("list-container");
const routineWorkInput = document.getElementById("routine-work");
const routineTimeInput = document.getElementById("routine-time");
const timeContainer = document.getElementById("time-container");
function addtask(){
    if (inputBox.value === ''){
        alert("You must write something")
    }
    else{
        let li = document.createElement("li")
        li.innerHTML = inputBox.value;
        listcontainer.append(li);
        let span = document.createElement("span")
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value=""
    saveData();
}


listcontainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
},false);

function saveData(){
    localStorage.setItem("data", listcontainer.innerHTML)
}

function showTask(){
    listcontainer.innerHTML = localStorage.getItem("data")

}


function addRoutineItem() {
    const work = routineWorkInput.value.trim();
    const time = routineTimeInput.value.trim();

    if (work === '' && time === '') {
        alert("Please add a routine task or time.");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `${work} ${time ? `at <strong>${time}</strong>` : ''}`;

    // Add delete (×) icon
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    span.onclick = () => li.remove();
    li.appendChild(span);

    timeContainer.appendChild(li);
    routineWorkInput.value = '';
    routineTimeInput.value = '';

    saveData();
}
showTask();