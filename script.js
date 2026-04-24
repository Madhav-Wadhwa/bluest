
// Get DOM elements
const form = document.getElementById('advisorForm');
const incomeInput = document.getElementById('income');
const expenseInput = document.getElementById('expense');
const riskSelect = document.getElementById('risk');
const resultDiv = document.getElementById('result');
const resultContent = document.getElementById('resultContent');
const errorDiv = document.getElementById('error');
const loader = document.getElementById('loader');

// Input validation function
function validateInputs() {
  const income = Number(incomeInput.value);
  const expense = Number(expenseInput.value);
  const risk = riskSelect.value;

  errorDiv.classList.remove('show');
  errorDiv.textContent = '';

  // Validation checks
  if (income <= 0) {
    showError('Please enter a valid monthly income');
    return false;
  }

  if (expense < 0) {
    showError('Monthly expenses cannot be negative');
    return false;
  }

  if (expense > income) {
    showError('⚠️ Your expenses exceed your income! Please adjust.');
    return false;
  }

  if (!risk) {
    showError('Please select a risk profile');
    return false;
  }

  return true;
}

// Show error message
function showError(message) {
  errorDiv.textContent = message;
  errorDiv.classList.add('show');
}

// Close result card
function closeResult() {
  resultDiv.classList.add('hidden');
  errorDiv.classList.remove('show');
}

// Format currency
function formatCurrency(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

// Generate advice based on risk profile
function generateAdvice(income, expense, risk) {
  const savings = income - expense;
  const savingsRate = ((savings / income) * 100).toFixed(1);
  const emergencyFund = expense * 6;
  const annualSavings = savings * 12;

  let investmentPlan = '';
  let riskDescription = '';
  let allocation = {};

  if (risk === 'low') {
    riskDescription = '🛡️ Conservative & Safe';
    investmentPlan = 'Fixed Deposits, Government Securities, Public Provident Fund (PPF)';
    allocation = {
      'Fixed Deposits': '60%',
      'PPF / Bonds': '25%',
      'Savings Account': '15%'
    };
  } else if (risk === 'medium') {
    riskDescription = '⚖️ Balanced Growth';
    investmentPlan = 'Balanced Mutual Funds, SIP in Index Funds, Mixed Assets';
    allocation = {
      'Equity Funds (SIP)': '50%',
      'Bonds & FDs': '30%',
      'Cash Reserve': '20%'
    };
  } else if (risk === 'high') {
    riskDescription = '🚀 Aggressive Growth';
    investmentPlan = 'Index Funds, Growth-focused SIP, Stocks, Crypto (Small %)';
    allocation = {
      'Equity Funds': '70%',
      'Growth Stocks': '20%',
      'Emergency Reserve': '10%'
    };
  }

  return {
    savings,
    savingsRate,
    emergencyFund,
    annualSavings,
    investmentPlan,
    riskDescription,
    allocation
  };
}

// Main advice function
function getAdvice() {
  if (!validateInputs()) {
    return;
  }

  // Show loader
  loader.classList.remove('hidden');
  resultDiv.classList.add('hidden');

  // Simulate AI processing delay
  setTimeout(() => {
    loader.classList.add('hidden');

    const income = Number(incomeInput.value);
    const expense = Number(expenseInput.value);
    const risk = riskSelect.value;

    const advice = generateAdvice(income, expense, risk);

    // Generate result HTML
    let resultHTML = `
      <div class="recommendation">
        <h3><i class="fas fa-wallet"></i> Monthly Savings</h3>
        <p class="amount">${formatCurrency(advice.savings)}</p>
        <p style="font-size: 0.9em; color: #999;">Savings Rate: ${advice.savingsRate}% of your income</p>
      </div>

      <div class="recommendation">
        <h3><i class="fas fa-life-ring"></i> Emergency Fund</h3>
        <p class="amount">${formatCurrency(advice.emergencyFund)}</p>
        <p style="font-size: 0.9em; color: #999;">6 months of expenses (Financial Security)</p>
      </div>

      <div class="recommendation">
        <h3><i class="fas fa-chart-bar"></i> Annual Investment Potential</h3>
        <p class="amount">${formatCurrency(advice.annualSavings)}</p>
        <p style="font-size: 0.9em; color: #999;">Yearly amount you can invest</p>
      </div>

      <div class="recommendation">
        <h3><i class="fas fa-balance-scale"></i> Risk Profile</h3>
        <p style="font-size: 1.1em; margin-bottom: 10px;">${advice.riskDescription}</p>
        <p><strong>Recommended Investment Plan:</strong></p>
        <p style="color: #667eea; margin-top: 8px;">${advice.investmentPlan}</p>
      </div>

      <div class="recommendation">
        <h3><i class="fas fa-pie-chart"></i> Suggested Asset Allocation</h3>
        <div style="margin-top: 12px;">
    `;

    for (const [asset, percentage] of Object.entries(advice.allocation)) {
      resultHTML += `
        <div style="margin: 10px 0; display: flex; justify-content: space-between; align-items: center;">
          <span>${asset}</span>
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 150px; height: 8px; background: #e5e5e5; border-radius: 4px;">
              <div style="width: ${percentage}; height: 100%; background: linear-gradient(90deg, #667eea, #764ba2); border-radius: 4px;"></div>
            </div>
            <span style="color: #667eea; font-weight: 600; min-width: 40px;">${percentage}</span>
          </div>
        </div>
      `;
    }

    resultHTML += `
        </div>
      </div>

      <div class="recommendation" style="background: linear-gradient(135deg, #fff5e6 0%, #ffe8cc 100%); border-left-color: #f39c12;">
        <h3 style="color: #f39c12;"><i class="fas fa-lightbulb"></i> Smart Tips</h3>
        <ul style="margin-left: 20px; color: #555;">
          <li style="margin: 8px 0;">Start building your emergency fund first</li>
          <li style="margin: 8px 0;">Automate your investments through SIPs for consistency</li>
          <li style="margin: 8px 0;">Review and rebalance your portfolio annually</li>
          <li style="margin: 8px 0;">Keep increasing your savings as your income grows</li>
          <li style="margin: 8px 0;">Avoid emotional investment decisions</li>
        </ul>
      </div>

      <div style="margin-top: 20px; padding: 15px; background: #f0f0f0; border-radius: 8px; font-size: 0.9em; color: #666; border-left: 4px solid #999;">
        <p><strong>Disclaimer:</strong> This is AI-generated advice for educational purposes. Please consult a certified financial advisor before making investment decisions. Past performance does not guarantee future results.</p>
      </div>
    `;

    resultContent.innerHTML = resultHTML;
    resultDiv.classList.remove('hidden');

    // Scroll to result smoothly
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 800); // 800ms delay for realistic AI processing
}

// Add event listeners
form.addEventListener('submit', getAdvice);

// Clear error when user starts typing
incomeInput.addEventListener('input', () => errorDiv.classList.remove('show'));
expenseInput.addEventListener('input', () => errorDiv.classList.remove('show'));
riskSelect.addEventListener('change', () => errorDiv.classList.remove('show'));

// Allow Enter key to submit form
form.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
    e.preventDefault();
    getAdvice();
  }
});
