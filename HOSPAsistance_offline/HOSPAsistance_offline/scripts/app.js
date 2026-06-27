const medicineForm = document.getElementById('medicineForm');
const medicineResult = document.getElementById('medicineResult');
const micBtn = document.getElementById('micBtn');
const voiceText = document.getElementById('voiceText');
const languageSelect = document.getElementById('languageSelect');
const languageOutput = document.getElementById('languageOutput');

medicineForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const med = document.getElementById('medicineName').value.trim();
  const age = Number(document.getElementById('age').value);
  const condition = document.getElementById('condition').value;

  let warning = 'General information only. Please consult a doctor before using any medicine.';
  if (age < 12) warning = 'Child dosage requires doctor/pharmacist confirmation.';
  if (condition !== 'none') warning = `Extra caution needed for ${condition}. Consult a medical professional.`;

  medicineResult.style.display = 'block';
  medicineResult.innerHTML = `<strong>${med}</strong><br>${warning}<br><br>Future add-on: connect this form to a medicine database/API.`;
});

micBtn.addEventListener('click', () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  voiceText.style.display = 'block';

  if (!SpeechRecognition) {
    voiceText.textContent = 'Speech recognition is not supported in this browser. Try Chrome.';
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'en-IN';
  recognition.start();
  voiceText.textContent = 'Listening...';

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    voiceText.innerHTML = `<strong>You said:</strong> ${text}<br>Emergency module can route this text to ambulance/contact support.`;
  };

  recognition.onerror = () => {
    voiceText.textContent = 'Could not capture voice. Please try again.';
  };
});

languageSelect.addEventListener('change', () => {
  const messages = {
    en: 'English support selected.',
    hi: 'Hindi support selected.',
    te: 'Telugu support selected.',
    ta: 'Tamil support selected.',
    kn: 'Kannada support selected.'
  };
  languageOutput.textContent = messages[languageSelect.value];
});
