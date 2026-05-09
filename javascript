const symptomForm = document.querySelector("#symptomForm");
const patientName = document.querySelector("#patientName");
const age = document.querySelector("#age");
const symptoms = document.querySelector("#symptoms");
const duration = document.querySelector("#duration");
const chatWindow = document.querySelector("#chatWindow");
const riskTitle = document.querySelector("#riskTitle");
const riskBadge = document.querySelector("#riskBadge");
const nextSteps = document.querySelector("#nextSteps");
const heartRate = document.querySelector("#heartRate");
const temperature = document.querySelector("#temperature");
const oxygen = document.querySelector("#oxygen");

const emergencyKeywords = [
  "chest pain",
  "breathing difficulty",
  "shortness of breath",
  "unconscious",
  "stroke",
  "severe bleeding",
  "seizure",
];

const moderateKeywords = [
  "fever",
  "vomiting",
  "dizziness",
  "infection",
  "pain",
  "weakness",
  "cough",
  "headache",
];

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function setRisk(level, title) {
  riskTitle.textContent = title;
  riskBadge.textContent = level;
  riskBadge.className = `risk-badge ${level.toLowerCase()}`;
}

function updateVitals(level) {
  if (level === "High") {
    heartRate.textContent = "104 bpm";
    temperature.textContent = "101.4 F";
    oxygen.textContent = "94%";
    return;
  }

  if (level === "Medium") {
    heartRate.textContent = "88 bpm";
    temperature.textContent = "99.8 F";
    oxygen.textContent = "97%";
    return;
  }

  heartRate.textContent = "76 bpm";
  temperature.textContent = "98.6 F";
  oxygen.textContent = "98%";
}

function renderSteps(steps) {
  nextSteps.innerHTML = steps.map((step) => `<li>${step}</li>`).join("");
}

function analyzeSymptoms(text) {
  const symptomText = text.toLowerCase();
  const hasEmergency = emergencyKeywords.some((keyword) => symptomText.includes(keyword));
  const hasModerate = moderateKeywords.some((keyword) => symptomText.includes(keyword));

  if (hasEmergency) {
    return {
      level: "High",
      title: "Urgent attention suggested",
      summary:
        "Some symptoms may be serious. Please seek immediate medical help or contact emergency services.",
      steps: [
        "Do not delay professional medical care.",
        "Keep the patient seated or resting safely.",
        "Share symptoms, age, and duration with a healthcare professional.",
      ],
    };
  }

  if (hasModerate || duration.value.includes("More than")) {
    return {
      level: "Medium",
      title: "Doctor consultation advised",
      summary:
        "The symptoms may need a medical consultation, especially if they continue or become worse.",
      steps: [
        "Book a doctor appointment if symptoms persist.",
        "Drink enough water and monitor temperature.",
        "Avoid self-medication without professional advice.",
      ],
    };
  }

  return {
    level: "Low",
    title: "Basic care guidance",
    summary:
      "The symptoms appear mild in this demo analysis. Continue monitoring and rest as needed.",
    steps: [
      "Rest and maintain hydration.",
      "Track symptoms for the next 24 hours.",
      "Consult a doctor if symptoms increase or new symptoms appear.",
    ],
  };
}

symptomForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const details = symptoms.value.trim();
  const result = analyzeSymptoms(details);

  addMessage(`${patientName.value}, age ${age.value}: ${details}`, "user");
  addMessage(result.summary, "bot");
  setRisk(result.level, result.title);
  updateVitals(result.level);
  renderSteps(result.steps);
});
