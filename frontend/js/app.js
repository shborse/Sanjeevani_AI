/* Sanjeevani AI — frontend app logic
   Talks to the Django REST backend at API_BASE. No frameworks: vanilla JS,
   MediaRecorder for voice capture, fetch for the pipeline calls. */

const API_BASE = (window.SANJEEVANI_API_BASE || 'http://127.0.0.1:8000/api');

// ---------- DOM refs ----------
const $ = (id) => document.getElementById(id);
const pulseBar = $('pulseBar');
const apiStatusBadge = $('apiStatusBadge');

const recordBtn = $('recordBtn');
const recordTimer = $('recordTimer');
const recordHint = $('recordHint');
const audioUpload = $('audioUpload');
const playback = $('playback');
const processBtn = $('processBtn');
const intakeError = $('intakeError');

const pipelineSteps = $('pipelineSteps');
const rawTranscriptEl = $('rawTranscript');
const englishTranscriptEl = $('englishTranscript');
const langChip = $('langChip');

const rxEmpty = $('rxEmpty');
const rxContent = $('rxContent');
const rxSymptoms = $('rxSymptoms');
const rxDiagnosis = $('rxDiagnosis');
const rxMedBody = $('rxMedBody');
const rxAdvice = $('rxAdvice');
const rxFollowup = $('rxFollowup');
const rxFlags = $('rxFlags');
const rxFlagsList = $('rxFlagsList');
const confirmCheckbox = $('confirmCheckbox');
const confirmBtn = $('confirmBtn');
const generatePdfBtn = $('generatePdfBtn');
const pdfLink = $('pdfLink');

// ---------- state ----------
let mediaRecorder = null;
let audioChunks = [];
let recordedBlob = null;
let timerInterval = null;
let secondsElapsed = 0;
let currentConsultationId = null;

// ---------- backend health check ----------
async function checkApiHealth() {
  try {
    const res = await fetch(`${API_BASE}/consultations/languages/`);
    if (!res.ok) throw new Error();
    apiStatusBadge.textContent = 'backend connected';
    apiStatusBadge.className = 'badge ok';
  } catch {
    apiStatusBadge.textContent = 'backend not reachable — start Django on :8000';
    apiStatusBadge.className = 'badge down';
  }
}
checkApiHealth();

// ---------- recording ----------
recordBtn.addEventListener('click', async () => {
  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = (e) => audioChunks.push(e.data);
    mediaRecorder.onstop = () => {
      recordedBlob = new Blob(audioChunks, { type: 'audio/webm' });
      playback.src = URL.createObjectURL(recordedBlob);
      playback.classList.remove('hidden');
      processBtn.disabled = false;
      stream.getTracks().forEach((t) => t.stop());
      setRecordingUI(false);
    };
    mediaRecorder.start();
    setRecordingUI(true);
  } catch (err) {
    intakeError.textContent = 'Microphone access denied or unavailable. Use file upload instead.';
  }
});

function setRecordingUI(isRecording) {
  recordBtn.setAttribute('aria-pressed', String(isRecording));
  pulseBar.classList.toggle('live', isRecording);
  if (isRecording) {
    recordHint.textContent = 'Recording — tap to stop';
    secondsElapsed = 0;
    timerInterval = setInterval(() => {
      secondsElapsed += 1;
      const m = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
      const s = String(secondsElapsed % 60).padStart(2, '0');
      recordTimer.textContent = `${m}:${s}`;
    }, 1000);
  } else {
    recordHint.textContent = 'Tap to record again';
    clearInterval(timerInterval);
  }
}

audioUpload.addEventListener('change', () => {
  const file = audioUpload.files[0];
  if (!file) return;
  recordedBlob = file;
  playback.src = URL.createObjectURL(file);
  playback.classList.remove('hidden');
  processBtn.disabled = false;
});

// ---------- pipeline step UI ----------
function setStep(stepName, state) {
  const li = pipelineSteps.querySelector(`[data-step="${stepName}"]`);
  if (!li) return;
  li.classList.remove('active', 'done');
  if (state) li.classList.add(state);
}
function resetSteps() {
  ['upload', 'transcribe', 'translate', 'parse'].forEach((s) => setStep(s, null));
}

// ---------- main pipeline ----------
processBtn.addEventListener('click', runPipeline);

async function runPipeline() {
  if (!recordedBlob) return;
  intakeError.textContent = '';
  processBtn.disabled = true;
  resetSteps();
  rxContent.classList.add('hidden');
  rxEmpty.classList.remove('hidden');
  rxEmpty.querySelector('p').textContent = 'Processing…';
  pdfLink.classList.add('hidden');

  const sourceLanguage = $('sourceLanguage').value;
  langChip.textContent = sourceLanguage.toUpperCase();
  rawTranscriptEl.textContent = '…';
  rawTranscriptEl.classList.add('placeholder');
  englishTranscriptEl.textContent = '…';
  englishTranscriptEl.classList.add('placeholder');

  try {
    // Step 1: create patient (optional) + consultation, attach audio
    setStep('upload', 'active');
    const patientId = await maybeCreatePatient();
    const consultation = await createConsultation(patientId, sourceLanguage);
    currentConsultationId = consultation.id;
    await attachAudio(consultation.id, recordedBlob);
    setStep('upload', 'done');

    // Steps 2-3: transcribe, translate, parse — one backend call,
    // animate the intermediate stages while we wait.
    setStep('transcribe', 'active');
    const processPromise = fetch(`${API_BASE}/consultations/${consultation.id}/process/`, { method: 'POST' });
    await sleep(600);
    setStep('transcribe', 'done');
    setStep('translate', 'active');
    await sleep(600);
    setStep('translate', 'done');
    setStep('parse', 'active');

    const res = await processPromise;
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || 'Processing failed.');
    setStep('parse', 'done');

    renderTranscripts(data);
    renderPrescription(data);
  } catch (err) {
    intakeError.textContent = err.message || 'Something went wrong. Is the Django backend running?';
    rxEmpty.querySelector('p').textContent = 'Once processed, the structured prescription appears here.';
  } finally {
    processBtn.disabled = false;
  }
}

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function maybeCreatePatient() {
  const full_name = $('patientName').value.trim();
  if (!full_name) return null;
  const body = {
    full_name,
    age: $('patientAge').value || null,
    gender: $('patientGender').value,
  };
  const res = await fetch(`${API_BASE}/patients/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.id;
}

async function createConsultation(patientId, sourceLanguage) {
  const body = {
    source_language: sourceLanguage,
    clinician_name: $('clinicianName').value.trim(),
  };
  if (patientId) body.patient = patientId;
  const res = await fetch(`${API_BASE}/consultations/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('Could not create consultation record.');
  return res.json();
}

async function attachAudio(consultationId, blob) {
  const form = new FormData();
  form.append('audio_file', blob, 'consultation.webm');
  const res = await fetch(`${API_BASE}/consultations/${consultationId}/`, {
    method: 'PATCH',
    body: form,
  });
  if (!res.ok) throw new Error('Could not upload audio.');
  return res.json();
}

function renderTranscripts(data) {
  rawTranscriptEl.textContent = data.raw_transcript || '(empty)';
  rawTranscriptEl.classList.remove('placeholder');
  englishTranscriptEl.textContent = data.english_translation || '(empty)';
  englishTranscriptEl.classList.remove('placeholder');
}

function renderPrescription(data) {
  rxEmpty.classList.add('hidden');
  rxContent.classList.remove('hidden');

  const lowConfFields = new Set((data.low_confidence_fields || []).map((f) => f.field));

  rxSymptoms.innerHTML = '';
  (data.symptoms || []).forEach((s, i) => {
    const li = document.createElement('li');
    li.textContent = typeof s === 'string' ? s : s.text;
    if (lowConfFields.has(`symptoms[${i}]`)) li.classList.add('low-conf');
    rxSymptoms.appendChild(li);
  });
  if (!data.symptoms || data.symptoms.length === 0) {
    rxSymptoms.innerHTML = '<li>No symptoms extracted.</li>';
  }

  rxDiagnosis.textContent = data.diagnosis_notes || '—';

  rxMedBody.innerHTML = '';
  (data.medicines || []).forEach((m, i) => {
    const tr = document.createElement('tr');
    if (lowConfFields.has(`medicines[${i}]`)) tr.classList.add('low-conf');
    tr.innerHTML = `<td>${escapeHtml(m.name)}</td><td>${escapeHtml(m.dosage)}</td>
      <td>${escapeHtml(m.frequency)}</td><td>${escapeHtml(m.duration)}</td>`;
    rxMedBody.appendChild(tr);
  });
  if (!data.medicines || data.medicines.length === 0) {
    rxMedBody.innerHTML = '<tr><td colspan="4">No medicines extracted.</td></tr>';
  }

  rxAdvice.textContent = data.advice || '—';
  rxFollowup.textContent = data.follow_up || '—';

  if (data.low_confidence_fields && data.low_confidence_fields.length > 0) {
    rxFlags.classList.remove('hidden');
    rxFlagsList.innerHTML = '';
    data.low_confidence_fields.forEach((f) => {
      const li = document.createElement('li');
      const pct = Math.round((f.confidence || 0) * 100);
      li.textContent = `${f.field}: "${f.value}" — ${pct}% confidence`;
      rxFlagsList.appendChild(li);
    });
    confirmCheckbox.checked = false;
  } else {
    rxFlags.classList.add('hidden');
  }
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '—';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ---------- confirm + generate PDF ----------
confirmBtn.addEventListener('click', async () => {
  if (!currentConsultationId) return;
  if (!rxFlags.classList.contains('hidden') && !confirmCheckbox.checked) {
    intakeError.textContent = 'Please review and check the confirmation box before confirming.';
    return;
  }
  intakeError.textContent = '';
  const res = await fetch(`${API_BASE}/consultations/${currentConsultationId}/confirm/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  if (res.ok) {
    confirmBtn.textContent = '✓ Confirmed';
    confirmBtn.disabled = true;
  } else {
    intakeError.textContent = 'Could not confirm the record.';
  }
});

generatePdfBtn.addEventListener('click', async () => {
  if (!currentConsultationId) return;
  intakeError.textContent = '';
  generatePdfBtn.disabled = true;
  generatePdfBtn.textContent = 'Generating…';
  try {
    const res = await fetch(`${API_BASE}/consultations/${currentConsultationId}/generate-pdf/`, { method: 'POST' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || 'Could not generate PDF.');
    pdfLink.href = data.prescription_pdf_url;
    pdfLink.classList.remove('hidden');
  } catch (err) {
    intakeError.textContent = err.message;
  } finally {
    generatePdfBtn.disabled = false;
    generatePdfBtn.textContent = 'Generate ABDM-ready PDF';
  }
});
