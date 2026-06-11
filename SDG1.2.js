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

function analyzeSymptoms(){

    let symptoms =
        document.getElementById("symptoms").value
        .toLowerCase();

    let response = "";

    if(symptoms.includes("fever")){
        response +=
        "Possible issue: Viral Infection.<br>";
    }

    if(symptoms.includes("headache")){
        response +=
        "Possible issue: Stress or Dehydration.<br>";
    }

    if(symptoms.includes("cough")){
        response +=
        "Possible issue: Cold or Respiratory Infection.<br>";
    }

    if(response === ""){
        response =
        "No matching symptoms found. Consult a healthcare professional if symptoms persist.";
    }

    document.getElementById("analysisResult").innerHTML =
        response;
}
