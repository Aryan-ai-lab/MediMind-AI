loadReminders();

function addReminder() {

    let medicine = document.getElementById("medicine").value;
    let time = document.getElementById("time").value;

    if(medicine === "" || time === ""){
        alert("Please fill all fields");
        return;
    }

    let reminders =
        JSON.parse(localStorage.getItem("reminders")) || [];

    reminders.push({
        medicine,
        time
    });

    localStorage.setItem(
        "reminders",
        JSON.stringify(reminders)
    );

    document.getElementById("medicine").value = "";
    document.getElementById("time").value = "";

    loadReminders();
}

function loadReminders(){

    let reminderList =
        document.getElementById("reminderList");

    reminderList.innerHTML = "";

    let reminders =
        JSON.parse(localStorage.getItem("reminders")) || [];

    reminders.forEach(reminder => {

        let li = document.createElement("li");

        li.innerHTML =
            `${reminder.medicine} - ${reminder.time}`;

        reminderList.appendChild(li);
    });
}

function calculateHealth(){

    let sleep =
        Number(document.getElementById("sleep").value);

    let water =
        Number(document.getElementById("water").value);

    let exercise =
        Number(document.getElementById("exercise").value);

    let score = 0;

    if(sleep >= 7) score += 40;
    else score += 20;

    if(water >= 2) score += 30;
    else score += 15;

    if(exercise >= 30) score += 30;
    else score += 10;

    let result = "";

    if(score >= 80){
        result = "Excellent Health Habits";
    }
    else if(score >= 60){
        result = "Good Health Habits";
    }
    else{
        result = "Needs Improvement";
    }

    document.getElementById("healthResult").innerHTML =
        `<h3>Health Score: ${score}/100</h3>
         <p>${result}</p>`;
}

async function analyzeSymptoms() {

    let symptoms =
    document.getElementById("symptoms").value;

    if(symptoms.trim() === ""){

        alert("Please enter symptoms");

        return;
    }

    document.getElementById(
    "analysisResult").innerHTML =
    "Analyzing symptoms using AI...";

    try {

        const response =
        await fetch(
        "http://127.0.0.1:5000/analyze",
        {
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                symptoms:symptoms
            })
        });

        const data =
        await response.json();

        document.getElementById(
        "analysisResult").innerHTML =

        `
        <h3>AI Analysis</h3>
        <p>${data.response}</p>
        `;

    }

    catch(error){

        document.getElementById(
        "analysisResult").innerHTML =

        "Error connecting to AI backend.";

        console.error(error);
    }
}