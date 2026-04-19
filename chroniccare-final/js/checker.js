// ===== CHRONIC CARE RISK ENGINE =====

const THRESHOLDS = {
  bmi: { low: [18.5, 24.9], medium: [25, 29.9], high_low: 18.4, high_high: 30 },
  systolic: { normal: 120, elevated: 130, high: 140, crisis: 180 },
  diastolic: { normal: 80, high: 90, crisis: 120 },
  glucose: { normal: 100, prediabetes: 126, diabetes: 126 },
  age: { risk_start: 45, high_risk: 60 }
};

function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', status: 'warn', score: 1 };
  if (bmi <= 24.9) return { label: 'Normal', status: 'normal', score: 0 };
  if (bmi <= 29.9) return { label: 'Overweight', status: 'warn', score: 2 };
  if (bmi <= 34.9) return { label: 'Obese I', status: 'high', score: 3 };
  return { label: 'Obese II+', status: 'high', score: 4 };
}

function getBPCategory(sys, dia) {
  if (sys >= 180 || dia >= 120) return { label: 'Hypertensive Crisis', status: 'high', score: 5 };
  if (sys >= 140 || dia >= 90) return { label: 'High BP Stage 2', status: 'high', score: 4 };
  if (sys >= 130 || dia >= 80) return { label: 'High BP Stage 1', status: 'warn', score: 2 };
  if (sys >= 120) return { label: 'Elevated', status: 'warn', score: 1 };
  return { label: 'Normal', status: 'normal', score: 0 };
}

function getGlucoseCategory(glucose, type) {
  const isFasting = type === 'fasting';
  if (isFasting) {
    if (glucose < 70) return { label: 'Low (Hypoglycemia)', status: 'warn', score: 2 };
    if (glucose <= 99) return { label: 'Normal', status: 'normal', score: 0 };
    if (glucose <= 125) return { label: 'Prediabetes', status: 'warn', score: 2 };
    return { label: 'Diabetic Range', status: 'high', score: 4 };
  } else {
    if (glucose < 70) return { label: 'Low (Hypoglycemia)', status: 'warn', score: 2 };
    if (glucose <= 140) return { label: 'Normal', status: 'normal', score: 0 };
    if (glucose <= 199) return { label: 'Prediabetes', status: 'warn', score: 2 };
    return { label: 'Diabetic Range', status: 'high', score: 4 };
  }
}

function getAgeScore(age) {
  if (age >= 60) return 3;
  if (age >= 45) return 2;
  if (age >= 35) return 1;
  return 0;
}

function getLifestyleScore(smoking, activity, alcohol) {
  let score = 0;
  if (smoking === 'current') score += 3;
  else if (smoking === 'former') score += 1;
  if (activity === 'sedentary') score += 2;
  else if (activity === 'light') score += 1;
  if (alcohol === 'heavy') score += 2;
  else if (alcohol === 'moderate') score += 1;
  return score;
}

function getFamilyScore(familyHistory) {
  let score = 0;
  if (familyHistory.includes('diabetes')) score += 2;
  if (familyHistory.includes('heart')) score += 2;
  if (familyHistory.includes('hypertension')) score += 1;
  return score;
}

function calculateRisk(data) {
  const { age, weight, height, systolic, diastolic, glucose, glucoseType,
          smoking, activity, alcohol, familyHistory } = data;

  const heightM = height / 100;
  const bmi = weight / (heightM * heightM);

  const bmiCat = getBMICategory(bmi);
  const bpCat = getBPCategory(systolic, diastolic);
  const glucCat = getGlucoseCategory(glucose, glucoseType);
  const ageScore = getAgeScore(age);
  const lifestyleScore = getLifestyleScore(smoking, activity, alcohol);
  const familyScore = getFamilyScore(familyHistory || []);

  const totalScore = bmiCat.score + bpCat.score + glucCat.score + ageScore + lifestyleScore + familyScore;
  const maxScore = 21;
  const percentage = Math.round((totalScore / maxScore) * 100);

  let riskLevel, riskColor, riskHex;
  if (percentage <= 25) { riskLevel = 'low'; riskColor = 'Low Risk'; riskHex = '#2dd4a0'; }
  else if (percentage <= 55) { riskLevel = 'medium'; riskColor = 'Moderate Risk'; riskHex = '#f0a500'; }
  else { riskLevel = 'high'; riskColor = 'High Risk'; riskHex = '#e84057'; }

  const tips = getTips(riskLevel, bmiCat, bpCat, glucCat, smoking, activity);

  return { bmi: bmi.toFixed(1), bmiCat, bpCat, glucCat, totalScore, percentage, riskLevel, riskColor, riskHex, tips };
}

function getTips(level, bmi, bp, gluc, smoking, activity) {
  const tips = [];

  if (bmi.status !== 'normal') {
    if (bmi.score > 0) tips.push('Aim for a BMI between 18.5–24.9 through balanced diet and regular exercise');
    if (bmi.score < 0) tips.push('Consider nutritious calorie-dense foods to reach a healthy weight');
  }
  if (bp.status !== 'normal') {
    tips.push('Reduce sodium intake to under 2,300 mg/day and monitor blood pressure regularly');
    tips.push('Practice stress-reduction techniques like meditation or deep breathing');
  }
  if (gluc.status !== 'normal') {
    tips.push('Limit refined carbohydrates and sugary beverages; choose complex carbs instead');
    tips.push('Monitor blood sugar regularly and consult your doctor about glucose management');
  }
  if (smoking === 'current') {
    tips.push('Quitting smoking is one of the highest-impact steps for cardiovascular health');
  }
  if (activity === 'sedentary') {
    tips.push('Aim for at least 150 minutes of moderate aerobic activity weekly');
  }

  if (level === 'low') {
    tips.push('Maintain annual health check-ups to keep your metrics in the healthy range');
    tips.push('Continue your healthy lifestyle habits — they are your best long-term medicine');
  } else if (level === 'medium') {
    tips.push('Schedule a comprehensive health screening with your physician within 3 months');
    tips.push('Consider a Mediterranean-style diet rich in fruits, vegetables, and whole grains');
  } else {
    tips.push('Consult a healthcare professional promptly for a comprehensive evaluation');
    tips.push('Do not delay — early medical intervention significantly improves outcomes');
    tips.push('Keep a health journal and track your metrics daily until your appointment');
  }

  return tips.slice(0, 5);
}

// ===== RENDER RESULT =====
function renderResult(result) {
  const panel = document.getElementById('resultPanel');
  const { bmi, bmiCat, bpCat, glucCat, percentage, riskLevel, riskColor, riskHex, tips } = result;

  const circumference = 2 * Math.PI * 38;
  const dashOffset = circumference - (percentage / 100) * circumference;

  panel.innerHTML = `
    <div class="result-card ${riskLevel} reveal visible">
      <div class="result-header">
        <div>
          <p style="font-size:0.78rem;color:var(--text-muted);font-weight:600;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px;">Your Risk Assessment</p>
          <span class="result-badge ${riskLevel}">${riskColor}</span>
        </div>
        <div class="result-score-ring">
          <svg width="90" height="90" viewBox="0 0 90 90">
            <circle cx="45" cy="45" r="38" fill="none" stroke="#eee" stroke-width="7"/>
            <circle cx="45" cy="45" r="38" fill="none" stroke="${riskHex}" stroke-width="7"
              stroke-dasharray="${circumference}" stroke-dashoffset="${dashOffset}"
              stroke-linecap="round" style="transition:stroke-dashoffset 1.2s ease"/>
          </svg>
          <div class="result-score-text">
            <strong>${percentage}%</strong>
            <small>Score</small>
          </div>
        </div>
      </div>

      <div class="result-metrics">
        <div class="result-metric-item">
          <div class="label">BMI</div>
          <div class="val">${bmi}</div>
          <div class="status status-${bmiCat.status}">${bmiCat.label}</div>
        </div>
        <div class="result-metric-item">
          <div class="label">Blood Pressure</div>
          <div class="val">${document.getElementById('systolic').value}/${document.getElementById('diastolic').value}</div>
          <div class="status status-${bpCat.status}">${bpCat.label}</div>
        </div>
        <div class="result-metric-item">
          <div class="label">Blood Glucose</div>
          <div class="val">${document.getElementById('glucose').value} mg/dL</div>
          <div class="status status-${glucCat.status}">${glucCat.label}</div>
        </div>
        <div class="result-metric-item">
          <div class="label">Risk Score</div>
          <div class="val">${result.totalScore}/21</div>
          <div class="status status-${riskLevel === 'low' ? 'normal' : riskLevel === 'medium' ? 'warn' : 'high'}">${riskColor}</div>
        </div>
      </div>

      <div style="margin-bottom:18px">
        <div style="font-size:0.82rem;font-weight:700;color:var(--text);margin-bottom:8px;">Overall Risk Level</div>
        <div style="height:12px;background:var(--border);border-radius:50px;overflow:hidden;">
          <div style="height:100%;width:${percentage}%;background:${riskHex};border-radius:50px;transition:width 1.2s ease;"></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:var(--text-muted);margin-top:6px;">
          <span>Low</span><span>Moderate</span><span>High</span>
        </div>
      </div>

      <div>
        <div style="font-size:0.82rem;font-weight:700;color:var(--text);margin-bottom:12px;">Personalized Recommendations</div>
        <ul class="tips-list">
          ${tips.map(t => `<li>${t}</li>`).join('')}
        </ul>
      </div>

      <div style="margin-top:20px;padding:14px;background:rgba(240,165,0,0.07);border-radius:10px;border:1px solid rgba(240,165,0,0.2);font-size:0.78rem;color:#7a5a00;line-height:1.55;">
        ⚠️ <strong>Medical Disclaimer:</strong> This tool is for educational purposes only and does not constitute medical advice. Always consult a qualified healthcare professional for diagnosis and treatment.
      </div>
    </div>

    <div style="background:var(--bg-card);border-radius:16px;padding:20px;border:1px solid var(--border);">
      <div style="font-weight:700;color:var(--primary);margin-bottom:14px;font-size:0.9rem;">What these numbers mean</div>
      <div class="info-cards" style="margin-top:0;">
        <div class="info-card ${bmiCat.status === 'normal' ? '' : bmiCat.status === 'warn' ? 'warn' : 'danger'}">
          <h4>BMI: ${bmi} — ${bmiCat.label}</h4>
          <p>WHO standard: 18.5–24.9 is healthy. Your BMI indicates ${bmiCat.status === 'normal' ? 'you are in the healthy range' : 'attention may be needed'}.</p>
        </div>
        <div class="info-card ${bpCat.status === 'normal' ? '' : bpCat.status === 'warn' ? 'warn' : 'danger'}">
          <h4>BP: ${bpCat.label}</h4>
          <p>AHA standard: Below 120/80 mmHg is normal. ${bpCat.status === 'normal' ? 'Your reading is in the healthy range.' : 'Consider lifestyle modifications.'}</p>
        </div>
      </div>
      <div style="margin-top:14px;text-align:center;">
        <button onclick="window.print()" class="btn-secondary" style="font-size:0.85rem;padding:10px 20px;">🖨️ Print Report</button>
      </div>
    </div>
  `;
}

// ===== FORM HANDLING =====
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('checkerForm');
  if (!form) return;

  // Family history checkboxes
  const familyCheckboxes = document.querySelectorAll('.family-check');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const fields = ['age', 'weight', 'height', 'systolic', 'diastolic', 'glucose'];
    const data = {};

    fields.forEach(id => {
      const el = document.getElementById(id);
      const errEl = document.getElementById(id + 'Err');
      const val = parseFloat(el.value);

      if (!el.value || isNaN(val) || val <= 0) {
        el.classList.add('error');
        if (errEl) errEl.classList.add('show');
        valid = false;
      } else {
        el.classList.remove('error');
        if (errEl) errEl.classList.remove('show');
        data[id] = val;
      }
    });

    if (!valid) return;

    data.glucoseType = document.getElementById('glucoseType').value;
    data.smoking = document.getElementById('smoking').value;
    data.activity = document.getElementById('activity').value;
    data.alcohol = document.getElementById('alcohol').value;
    data.familyHistory = Array.from(familyCheckboxes)
      .filter(c => c.checked).map(c => c.value);

    const btn = document.getElementById('checkBtn');
    btn.disabled = true;
    btn.innerHTML = '<span style="display:inline-block;animation:spin 1s linear infinite">⟳</span> Analyzing...';

    setTimeout(() => {
      const result = calculateRisk(data);
      renderResult(result);
      btn.disabled = false;
      btn.innerHTML = '🔍 Analyze My Health Risk';
      document.getElementById('resultPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 800);
  });

  // Clear errors on input
  document.querySelectorAll('.form-control').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      const errEl = document.getElementById(el.id + 'Err');
      if (errEl) errEl.classList.remove('show');
    });
  });
});

// Spin animation for loader
const style = document.createElement('style');
style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(style);
