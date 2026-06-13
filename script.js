async function getPatientData(){

    const response = await fetch("YOUR_API_URL");

    const data = await response.json();

    const patient = data.find(p => p.name === "Jessica Taylor");

    document.getElementById("patientName").innerText = patient.name;

    document.getElementById("gender").innerText =
    "Gender: " + patient.gender;

    document.getElementById("dob").innerText =
    "DOB: " + patient.date_of_birth;

    document.getElementById("patientImage").src =
    patient.profile_picture;

}

getPatientData();