/* ==========================================
   CHILLAR CORE APPLICATION SCRIPT (WITH FULL VALIDATION)
   ========================================== */

// --- Category definitions & Styling configurations ---
const CONFIG = {
  categories: {
    'Food': { icon: 'restaurant', color: 'hsl(350, 84%, 58%)' },          // Rose/Red
    'Books & Study': { icon: 'menu_book', color: 'hsl(210, 85%, 55%)' },   // Blue
    'Rent & Utilities': { icon: 'home', color: 'hsl(38, 92%, 50%)' },      // Orange
    'Transport': { icon: 'directions_bus', color: 'hsl(180, 70%, 45%)' },  // Teal
    'Entertainment': { icon: 'sports_esports', color: 'hsl(275, 85%, 60%)' }, // Purple
    'Part-time Income': { icon: 'work', color: 'hsl(150, 84%, 40%)' },     // Green
    'Other': { icon: 'category', color: 'hsl(215, 15%, 55%)' }            // Gray
  },
  defaultBudget: 1200
};

// --- Mock Data Template for Demo Import ---
const MOCK_DATA = {
  theme: 'dark',
  currency: 'USD',
  primaryHue: 250,
  bio: 'Sophomore | Economics Major',
  budget: {
    global: 1000,
    categories: {
      'Food': 250,
      'Entertainment': 150,
      'Books & Study': 100,
      'Transport': 80
    }
  },
  goals: [
    {
      id: 'goal-1',
      name: 'Semester Break Trip',
      target: 600,
      current: 450,
      date: '2026-08-15'
    },
    {
      id: 'goal-2',
      name: 'New iPad & Pencil',
      target: 800,
      current: 200,
      date: '2026-10-01'
    }
  ],
  transactions: [
    {
      id: 'tx-1',
      description: 'Part-time Tutoring Pay',
      amount: 450,
      type: 'income',
      category: 'Part-time Income',
      date: '2026-06-20',
      classification: 'need'
    },
    {
      id: 'tx-2',
      description: 'Monthly Apartment Rent',
      amount: 500,
      type: 'expense',
      category: 'Rent & Utilities',
      date: '2026-06-01',
      classification: 'need'
    },
    {
      id: 'tx-3',
      description: 'Textbooks for Semester',
      amount: 110,
      type: 'expense',
      category: 'Books & Study',
      date: '2026-06-18',
      classification: 'need'
    },
    {
      id: 'tx-4',
      description: 'Dinner with Study Group',
      amount: 42,
      type: 'expense',
      category: 'Food',
      date: '2026-06-19',
      classification: 'want'
    },
    {
      id: 'tx-5',
      description: 'Grocery Shopping',
      amount: 68,
      type: 'expense',
      category: 'Food',
      date: '2026-06-15',
      classification: 'need'
    },
    {
      id: 'tx-6',
      description: 'Concert Tickets',
      amount: 85,
      type: 'expense',
      category: 'Entertainment',
      date: '2026-06-17',
      classification: 'want'
    },
    {
      id: 'tx-7',
      description: 'Subway Pass Refill',
      amount: 30,
      type: 'expense',
      category: 'Transport',
      date: '2026-06-16',
      classification: 'need'
    },
    {
      id: 'tx-8',
      description: 'Online Coding Course',
      amount: 15,
      type: 'expense',
      category: 'Books & Study',
      date: '2026-06-14',
      classification: 'want'
    }
  ]
};

// --- Clean Slate Data structure for new accounts ---
const CLEAN_SLATE_DATA = {
  theme: 'dark',
  currency: 'USD',
  primaryHue: 250,
  bio: '',
  academicYear: 'Sophomore',
  avatarEmoji: '🎓',
  budget: {
    global: 1000,
    categories: {}
  },
  goals: [],
  transactions: []
};

// --- App State Holder ---
let state = {
  theme: 'dark',
  currency: 'USD',
  primaryHue: 250,
  bio: '',
  academicYear: 'Sophomore',
  avatarEmoji: '🎓',
  transactions: [],
  budget: {
    global: CONFIG.defaultBudget,
    categories: {}
  },
  goals: []
};

// --- Active Authentication Context ---
let activeUser = '';
let usersDatabase = [];

// --- DOM Cache Elements ---
const DOM = {
  themeToggle: document.getElementById('theme-toggle'),
  currentDate: document.getElementById('current-date'),
  navButtons: document.querySelectorAll('.nav-menu .nav-btn'),
  tabPanes: document.querySelectorAll('.tab-pane'),
  quickAddBtn: document.getElementById('quick-add-btn'),
  
  // Auth Gates
  authView: document.getElementById('auth-view'),
  appView: document.getElementById('app-view'),
  tabLoginBtn: document.getElementById('tab-login-btn'),
  tabRegisterBtn: document.getElementById('tab-register-btn'),
  loginForm: document.getElementById('login-form'),
  loginUsername: document.getElementById('login-username'),
  loginPassword: document.getElementById('login-password'),
  loginErrorMsg: document.getElementById('login-error-msg'),
  registerForm: document.getElementById('register-form'),
  registerEmail: document.getElementById('register-email'),
  registerUsername: document.getElementById('register-username'),
  registerPassword: document.getElementById('register-password'),
  registerConfirmPassword: document.getElementById('register-confirm-password'),
  registerErrorMsg: document.getElementById('register-error-msg'),
  userAvatar: document.getElementById('user-avatar'),
  userNameLbl: document.getElementById('user-name-lbl'),
  userRoleLbl: document.getElementById('user-role-lbl'),
  logoutBtn: document.getElementById('logout-btn'),
  profileTriggerBtn: document.getElementById('profile-trigger-btn'),
  dashboardWelcome: document.getElementById('dashboard-welcome'),

  // Dashboard Metrics
  metricBalance: document.getElementById('metric-balance'),
  metricBalanceChange: document.getElementById('metric-balance-change'),
  metricIncome: document.getElementById('metric-income'),
  metricExpenses: document.getElementById('metric-expenses'),
  metricWantsNeeds: document.getElementById('metric-wants-needs'),
  recentTransactionsList: document.getElementById('recent-transactions-list'),
  insightsContainer: document.getElementById('insights-container'),
  
  // Charts
  trendSvg: document.getElementById('trend-svg'),
  categoryDonutSvg: document.getElementById('category-donut-svg'),
  categoryLegendList: document.getElementById('category-legend-list'),
  topCategoryLbl: document.getElementById('top-category-lbl'),
  
  // Ledger Tab
  addTxBtn: document.getElementById('add-transaction-btn'),
  txSearchInput: document.getElementById('tx-search-input'),
  txFilterType: document.getElementById('tx-filter-type'),
  txFilterCategory: document.getElementById('tx-filter-category'),
  txSortBy: document.getElementById('tx-sort-by'),
  ledgerRowsList: document.getElementById('ledger-rows-list'),
  
  // Budgets Tab
  budgetLimitsForm: document.getElementById('budget-limits-form'),
  globalBudgetInput: document.getElementById('global-budget-input'),
  categoryBudgetInputs: document.getElementById('category-budget-inputs'),
  budgetRatioText: document.getElementById('budget-ratio-text'),
  budgetPercentageBadge: document.getElementById('budget-percentage-badge'),
  globalBudgetProgressBar: document.getElementById('global-budget-progress-bar'),
  categoryProgressContainer: document.getElementById('category-progress-container'),
  
  // Splitter Tab
  billSplitterForm: document.getElementById('bill-splitter-form'),
  billName: document.getElementById('bill-name'),
  billTotalAmount: document.getElementById('bill-total-amount'),
  billPayer: document.getElementById('bill-payer'),
  billMembers: document.getElementById('bill-members'),
  splitMethod: document.getElementById('split-method'),
  unequalSplitsWrapper: document.getElementById('unequal-splits-wrapper'),
  customPercentageInputs: document.getElementById('custom-percentage-inputs'),
  percentSumVal: document.getElementById('percent-sum-val'),
  percentageSumStatus: document.getElementById('percentage-sum-status'),
  splitterEmptyState: document.getElementById('splitter-empty-state'),
  splitterResults: document.getElementById('splitter-results'),
  resultBillName: document.getElementById('result-bill-name'),
  resultBillTotal: document.getElementById('result-bill-total'),
  resultBillPayer: document.getElementById('result-bill-payer'),
  resultBillCount: document.getElementById('result-bill-count'),
  sharesListContainer: document.getElementById('shares-list-container'),
  shareableSplitText: document.getElementById('shareable-split-text'),
  copySplitBtn: document.getElementById('copy-split-btn'),
  
  // Savings Tab
  addGoalBtn: document.getElementById('add-goal-btn'),
  savingsGoalsGrid: document.getElementById('savings-goals-grid'),

  // Profile Settings Tab
  settingsUserAvatar: document.getElementById('settings-user-avatar'),
  settingsUserName: document.getElementById('settings-user-name'),
  settingsUserBio: document.getElementById('settings-user-bio'),
  settingsUserYear: document.getElementById('settings-user-year'),
  settingsUserEmail: document.getElementById('settings-user-email'),
  settingsUserDate: document.getElementById('settings-user-date'),
  currencySelector: document.getElementById('currency-selector'),
  btnLoadDemo: document.getElementById('btn-load-demo'),
  btnClearData: document.getElementById('btn-clear-data'),
  
  // Modals
  txModal: document.getElementById('transaction-modal'),
  txModalClose: document.getElementById('tx-modal-close'),
  txForm: document.getElementById('transaction-form'),
  txModalTitle: document.getElementById('tx-modal-title'),
  txEditId: document.getElementById('tx-edit-id'),
  txDescription: document.getElementById('tx-description'),
  txAmount: document.getElementById('tx-amount'),
  txType: document.getElementById('tx-type'),
  txCategory: document.getElementById('tx-category'),
  txDate: document.getElementById('tx-date'),
  txClassificationGroup: document.getElementById('tx-classification-group'),
  
  goalModal: document.getElementById('goal-modal'),
  goalModalClose: document.getElementById('goal-modal-close'),
  goalForm: document.getElementById('goal-form'),
  
  goalFundModal: document.getElementById('goal-fund-modal'),
  goalFundClose: document.getElementById('fund-modal-close'),
  goalFundForm: document.getElementById('goal-fund-form'),
  fundGoalId: document.getElementById('fund-goal-id'),
  fundActionType: document.getElementById('fund-action-type'),
  fundContextText: document.getElementById('fund-context-text'),
  fundAmount: document.getElementById('fund-amount'),
  fundAmountLabel: document.getElementById('fund-amount-label'),
  fundAvailableHint: document.getElementById('fund-available-hint'),
  fundSubmitBtn: document.getElementById('fund-submit-btn')
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  initDateDisplay();
  initAuthSystem();
  setupNavigation();
  initFormSelectors();
  setupEventListeners();
});

// --- DATE FORMATTER ---
function initDateDisplay() {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  DOM.currentDate.textContent = new Date().toLocaleDateString('en-US', options);
}

// --- USER AUTHENTICATION CONTROLLERS ---

// A simple polynomial string hashing helper
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString(16);
}

function initAuthSystem() {
  // Load users db
  const savedUsers = localStorage.getItem('chillar_users');
  if (savedUsers) {
    try {
      usersDatabase = JSON.parse(savedUsers);
    } catch (e) {
      usersDatabase = [];
    }
  }

  // Check active session
  const activeSession = localStorage.getItem('chillar_active_user');
  if (activeSession) {
    activeUser = activeSession;
    loadAppState();
    initTheme();
    
    // Update Profile widgets
    DOM.userAvatar.textContent = state.avatarEmoji || '🎓';
    DOM.userNameLbl.textContent = activeUser;
    if (DOM.userRoleLbl) DOM.userRoleLbl.textContent = state.academicYear || 'Sophomore';
    DOM.dashboardWelcome.textContent = `Welcome back, ${activeUser}!`;
    
    // Show main board
    DOM.authView.classList.add('hide');
    DOM.appView.classList.remove('hide');
    
    // Render Everything
    renderAll();
  } else {
    // Reset theme default for Auth screen
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.style.setProperty('--primary-hue', 250);
    
    DOM.appView.classList.add('hide');
    DOM.authView.classList.remove('hide');
  }

  // Setup Auth tabs triggers
  DOM.tabLoginBtn.addEventListener('click', () => showAuthTab('login'));
  DOM.tabRegisterBtn.addEventListener('click', () => showAuthTab('register'));
}

function showAuthTab(tab) {
  DOM.loginErrorMsg.classList.add('hide');
  DOM.registerErrorMsg.classList.add('hide');

  if (tab === 'login') {
    DOM.tabLoginBtn.classList.add('active');
    DOM.tabRegisterBtn.classList.remove('active');
    DOM.loginForm.classList.remove('hide');
    DOM.registerForm.classList.add('hide');
  } else {
    DOM.tabLoginBtn.classList.remove('active');
    DOM.tabRegisterBtn.classList.add('active');
    DOM.loginForm.classList.add('hide');
    DOM.registerForm.classList.remove('hide');
  }
}

// Register execution with strict credentials checks
function registerNewUser(email, username, password, confirmPassword) {
  DOM.registerErrorMsg.classList.add('hide');
  
  const normEmail = email.trim().toLowerCase();
  const normUser = username.trim();

  // 1. Email authenticity domain validator
  const emailParts = normEmail.split('@');
  if (emailParts.length !== 2) {
    showAuthError(DOM.registerErrorMsg, 'Please enter a valid email address.');
    return false;
  }
  const domain = emailParts[1];
  const allowedProviders = ['gmail.com', 'outlook.com', 'yahoo.com', 'hotmail.com', 'proton.me', 'protonmail.com', 'icloud.com', 'live.com', 'aol.com', 'yahoo.co.in', 'yandex.com', 'mail.com'];
  const isEdu = domain.endsWith('.edu') || domain.endsWith('.ac.in') || domain.endsWith('.edu.in');
  const isStandard = allowedProviders.includes(domain) || domain.endsWith('.org') || domain.endsWith('.net');
  
  if (!isEdu && !isStandard) {
    showAuthError(DOM.registerErrorMsg, 'Please register with a valid email provider (e.g. Gmail, Outlook, Yahoo, or student .edu email).');
    return false;
  }

  // 2. Username complexity check (. and _ only)
  const usernameRegex = /^[a-zA-Z0-9._]+$/;
  if (normUser.length < 3) {
    showAuthError(DOM.registerErrorMsg, 'Username must be at least 3 characters.');
    return false;
  }
  if (!usernameRegex.test(normUser)) {
    showAuthError(DOM.registerErrorMsg, 'Username can only contain letters, numbers, dots (.), and underscores (_).');
    return false;
  }

  // 3. Password complexity checks (Uppercase, Lowercase, Number, Special char, 8+ length)
  if (password.length < 8) {
    showAuthError(DOM.registerErrorMsg, 'Password must be at least 8 characters long.');
    return false;
  }
  if (!/[A-Z]/.test(password)) {
    showAuthError(DOM.registerErrorMsg, 'Password must include at least one uppercase letter.');
    return false;
  }
  if (!/[a-z]/.test(password)) {
    showAuthError(DOM.registerErrorMsg, 'Password must include at least one lowercase letter.');
    return false;
  }
  if (!/[0-9]/.test(password)) {
    showAuthError(DOM.registerErrorMsg, 'Password must include at least one number.');
    return false;
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    showAuthError(DOM.registerErrorMsg, 'Password must include at least one special character.');
    return false;
  }

  if (password !== confirmPassword) {
    showAuthError(DOM.registerErrorMsg, 'Passwords do not match.');
    return false;
  }

  // Duplicate Check
  const usernameExists = usersDatabase.some(u => u.username.toLowerCase() === normUser.toLowerCase());
  if (usernameExists) {
    showAuthError(DOM.registerErrorMsg, 'Username is already taken.');
    return false;
  }

  const emailExists = usersDatabase.some(u => u.email && u.email.toLowerCase() === normEmail);
  if (emailExists) {
    showAuthError(DOM.registerErrorMsg, 'An account is already registered with this email.');
    return false;
  }

  // Create User
  const newUser = {
    email: normEmail,
    username: normUser,
    passwordHash: simpleHash(password),
    registeredAt: new Date().toISOString()
  };

  usersDatabase.push(newUser);
  localStorage.setItem('chillar_users', JSON.stringify(usersDatabase));

  // Initialize state
  const initialData = JSON.parse(JSON.stringify(CLEAN_SLATE_DATA));
  localStorage.setItem(`chillar_state_${normUser}`, JSON.stringify(initialData));

  // Login
  loginUserSession(normUser);
  return true;
}

// Login verification
function verifyUserLogin(loginName, password) {
  DOM.loginErrorMsg.classList.add('hide');
  const query = loginName.trim().toLowerCase();

  // Support login via username OR email
  const user = usersDatabase.find(u => 
    u.username.toLowerCase() === query || 
    (u.email && u.email.toLowerCase() === query)
  );

  if (!user || user.passwordHash !== simpleHash(password)) {
    showAuthError(DOM.loginErrorMsg, 'Invalid username/email or password.');
    return false;
  }

  loginUserSession(user.username);
  return true;
}

function loginUserSession(username) {
  localStorage.setItem('chillar_active_user', username);
  activeUser = username;
  
  // Load new state
  loadAppState();
  initTheme();

  // Reset form inputs
  DOM.loginUsername.value = '';
  DOM.loginPassword.value = '';
  DOM.registerEmail.value = '';
  DOM.registerUsername.value = '';
  DOM.registerPassword.value = '';
  DOM.registerConfirmPassword.value = '';

  // DOM swaps
  DOM.userAvatar.textContent = state.avatarEmoji || '🎓';
  DOM.userNameLbl.textContent = activeUser;
  if (DOM.userRoleLbl) DOM.userRoleLbl.textContent = state.academicYear || 'Sophomore';
  DOM.dashboardWelcome.textContent = `Welcome back, ${activeUser}!`;
  
  DOM.authView.classList.add('hide');
  DOM.appView.classList.remove('hide');
  
  // Render
  renderAll();
}

function logoutUserSession() {
  if (confirm('Are you sure you want to sign out of Chillar?')) {
    localStorage.removeItem('chillar_active_user');
    activeUser = '';
    // Show Auth Gate
    initAuthSystem();
  }
}

function showAuthError(element, message) {
  element.textContent = message;
  element.classList.remove('hide');
}

// --- STATE MANAGEMENT ---
function loadAppState() {
  const userKey = `chillar_state_${activeUser}`;
  const savedState = localStorage.getItem(userKey);
  
  if (savedState) {
    try {
      state = JSON.parse(savedState);
      if (!state.academicYear) state.academicYear = 'Sophomore';
      if (!state.avatarEmoji) state.avatarEmoji = '🎓';
    } catch (e) {
      console.error('Failed parsing state, using defaults', e);
      state = JSON.parse(JSON.stringify(CLEAN_SLATE_DATA));
    }
  } else {
    // Populate clean slate data
    state = JSON.parse(JSON.stringify(CLEAN_SLATE_DATA));
    saveAppState();
  }
}

function saveAppState() {
  if (!activeUser) return;
  const userKey = `chillar_state_${activeUser}`;
  localStorage.setItem(userKey, JSON.stringify(state));
}

// --- THEME MANAGEMENT ---
function initTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  document.documentElement.style.setProperty('--primary-hue', state.primaryHue || 250);
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  saveAppState();
  
  // Re-draw charts to adapt to color changes
  drawTrendChart();
  drawCategoryDonut();
}

// --- NAVIGATION & ROUTING ---
function setupNavigation() {
  // Main Nav Buttons
  DOM.navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  // Intercept button links (like 'View All' transaction button)
  document.addEventListener('click', (e) => {
    if (e.target && e.target.classList.contains('btn-view-all')) {
      const targetTab = e.target.getAttribute('data-tab-goto');
      switchTab(targetTab);
    }
  });
}

function switchTab(tabId) {
  // Update sidebar active states
  DOM.navButtons.forEach(btn => {
    if (btn.getAttribute('data-tab') === tabId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Display correct content block
  DOM.tabPanes.forEach(pane => {
    if (pane.id === tabId) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });

  // Handle specific tab animations or draws
  if (tabId === 'dashboard') {
    // Trigger redraw for SVGs to adjust to dimensions if changed
    setTimeout(() => {
      drawTrendChart();
      drawCategoryDonut();
    }, 50);
  }
}

// --- FORM CONTROLS & SELECTORS INITIALIZATION ---
function initFormSelectors() {
  // Transaction type change rules category inputs
  DOM.txType.addEventListener('change', () => {
    populateCategoryDropdown(DOM.txType.value);
  });

  // Filter Categories setup
  const filterCatDropdown = DOM.txFilterCategory;
  filterCatDropdown.innerHTML = '<option value="all">All Categories</option>';
  Object.keys(CONFIG.categories).forEach(cat => {
    filterCatDropdown.innerHTML += `<option value="${cat}">${cat}</option>`;
  });

  // Load budgets category fields
  const budgetInputsGrid = DOM.categoryBudgetInputs;
  budgetInputsGrid.innerHTML = '';
  
  Object.keys(CONFIG.categories).forEach(cat => {
    if (cat === 'Part-time Income') return;
    
    const catData = CONFIG.categories[cat];
    
    budgetInputsGrid.innerHTML += `
      <div class="form-group">
        <label for="budget-${cat.replace(/\s+/g, '-')}">
          <span class="material-symbols-outlined" style="vertical-align:middle; font-size:16px; margin-right:4px; color:${catData.color}">${catData.icon}</span>
          ${cat} Limit
        </label>
        <div class="input-with-symbol">
          <span class="currency-symbol dynamic-currency-lbl">$</span>
          <input type="number" id="budget-${cat.replace(/\s+/g, '-')}" data-category="${cat}" class="cat-budget-input" min="0" step="0.01" placeholder="Unmonitored">
        </div>
      </div>
    `;
  });
}

function populateCategoryDropdown(type, selectedVal = '') {
  const categoryDropdown = DOM.txCategory;
  categoryDropdown.innerHTML = '';
  
  Object.keys(CONFIG.categories).forEach(cat => {
    const isIncomeCat = (cat === 'Part-time Income');
    
    if (type === 'income' && isIncomeCat) {
      categoryDropdown.innerHTML += `<option value="${cat}" ${selectedVal === cat ? 'selected' : ''}>${cat}</option>`;
    } else if (type === 'expense' && !isIncomeCat) {
      categoryDropdown.innerHTML += `<option value="${cat}" ${selectedVal === cat ? 'selected' : ''}>${cat}</option>`;
    }
  });

  if (type === 'income') {
    DOM.txClassificationGroup.classList.add('hide');
  } else {
    DOM.txClassificationGroup.classList.remove('hide');
  }
}

// --- RENDER ROUTINE ---
function renderAll() {
  updateCurrencyInputLabels();
  renderMetrics();
  renderRecentTransactions();
  renderLedger();
  renderBudgets();
  renderSavingsGoals();
  renderSplitterFormState();
  renderInsights();
  renderProfileSettingsTab();
  
  // Drawings
  drawTrendChart();
  drawCategoryDonut();
}

// --- CURRENCY PREFERENCE FORMATTERS ---

function getCurrencySymbol() {
  const map = { 'USD': '$', 'INR': '₹', 'EUR': '€', 'GBP': '£', 'CAD': 'C$' };
  return map[state.currency || 'USD'] || '$';
}

function updateCurrencyInputLabels() {
  const symbol = getCurrencySymbol();
  document.querySelectorAll('.dynamic-currency-lbl').forEach(el => {
    el.textContent = symbol;
  });
}

function formatCurrency(val) {
  const cur = state.currency || 'USD';
  const map = {
    'USD': { symbol: '$', locale: 'en-US' },
    'INR': { symbol: '₹', locale: 'en-IN' },
    'EUR': { symbol: '€', locale: 'de-DE' },
    'GBP': { symbol: '£', locale: 'en-GB' },
    'CAD': { symbol: 'C$', locale: 'en-CA' }
  };
  const cfg = map[cur] || map['USD'];
  return cfg.symbol + Number(val).toLocaleString(cfg.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// --- 1. RENDER METRICS ---
function renderMetrics() {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  // Filter current month transactions
  const monthlyTxs = state.transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  let totalIncome = 0;
  let totalExpenses = 0;
  let wantsAmt = 0;
  let needsAmt = 0;

  monthlyTxs.forEach(t => {
    if (t.type === 'income') {
      totalIncome += t.amount;
    } else {
      totalExpenses += t.amount;
      if (t.classification === 'want') {
        wantsAmt += t.amount;
      } else {
        needsAmt += t.amount;
      }
    }
  });

  // Calculate actual user remaining cash (All incomes - All expenses - Goals Allocations)
  let lifetimeIncome = 0;
  let lifetimeExpenses = 0;
  state.transactions.forEach(t => {
    if (t.type === 'income') lifetimeIncome += t.amount;
    else lifetimeExpenses += t.amount;
  });

  let totalAllocatedToGoals = state.goals.reduce((sum, g) => sum + g.current, 0);
  let availableCash = lifetimeIncome - lifetimeExpenses - totalAllocatedToGoals;

  DOM.metricBalance.textContent = formatCurrency(availableCash);
  if (availableCash < 0) {
    DOM.metricBalance.style.color = 'var(--danger)';
    DOM.metricBalanceChange.textContent = 'Budget Overdrawn! Adjust spendings.';
    DOM.metricBalanceChange.style.color = 'var(--danger)';
  } else {
    DOM.metricBalance.style.color = 'inherit';
    DOM.metricBalanceChange.textContent = 'Allocated and ready';
    DOM.metricBalanceChange.style.color = 'var(--text-muted)';
  }

  DOM.metricIncome.textContent = formatCurrency(totalIncome);
  DOM.metricExpenses.textContent = formatCurrency(totalExpenses);

  // Wants vs Needs ratio calculation
  const totalExpTracked = wantsAmt + needsAmt;
  if (totalExpTracked > 0) {
    const wantsPct = Math.round((wantsAmt / totalExpTracked) * 100);
    const needsPct = Math.round((needsAmt / totalExpTracked) * 100);
    DOM.metricWantsNeeds.textContent = `${wantsPct}% / ${needsPct}%`;
  } else {
    DOM.metricWantsNeeds.textContent = '0% / 0%';
  }
}

// --- 2. RECENT TRANSACTIONS ---
function renderRecentTransactions() {
  const recentList = DOM.recentTransactionsList;
  recentList.innerHTML = '';

  const sorted = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  const latest = sorted.slice(0, 4);

  if (latest.length === 0) {
    recentList.innerHTML = `
      <div class="empty-ledger">
        <span class="material-symbols-outlined">payments</span>
        <p>No recent activity logs.</p>
      </div>
    `;
    return;
  }

  latest.forEach(t => {
    const catConfig = CONFIG.categories[t.category] || CONFIG.categories['Other'];
    const symbol = t.type === 'income' ? '+' : '-';
    const classType = t.type === 'income' ? 'tx-income' : 'tx-expense';
    
    recentList.innerHTML += `
      <div class="recent-tx-row">
        <div class="tx-left">
          <div class="tx-icon-wrapper ${classType}">
            <span class="material-symbols-outlined">${catConfig.icon}</span>
          </div>
          <div class="tx-info">
            <h4>${t.description}</h4>
            <p>${formatDate(t.date)} &bull; ${t.category}</p>
          </div>
        </div>
        <div class="tx-amt ${classType}">${symbol}${formatCurrency(t.amount)}</div>
      </div>
    `;
  });
}

// --- 3. RENDERING LEDGER ---
function renderLedger() {
  const searchVal = DOM.txSearchInput.value.toLowerCase();
  const typeFilter = DOM.txFilterType.value;
  const catFilter = DOM.txFilterCategory.value;
  const sortBy = DOM.txSortBy.value;

  let filtered = state.transactions.filter(t => {
    const descMatch = t.description.toLowerCase().includes(searchVal);
    const typeMatch = typeFilter === 'all' || t.type === typeFilter;
    const catMatch = catFilter === 'all' || t.category === catFilter;
    return descMatch && typeMatch && catMatch;
  });

  filtered.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    
    if (sortBy === 'date-desc') return dateB - dateA;
    if (sortBy === 'date-asc') return dateA - dateB;
    if (sortBy === 'amount-desc') return b.amount - a.amount;
    if (sortBy === 'amount-asc') return a.amount - b.amount;
    return 0;
  });

  const ledgerContainer = DOM.ledgerRowsList;
  ledgerContainer.innerHTML = '';

  if (filtered.length === 0) {
    ledgerContainer.innerHTML = `
      <div class="empty-ledger">
        <span class="material-symbols-outlined">receipt_long</span>
        <p>No transactions match your search filters.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(t => {
    const catConfig = CONFIG.categories[t.category] || CONFIG.categories['Other'];
    const sign = t.type === 'income' ? '+' : '-';
    const amountClass = t.type === 'income' ? 'amt-income' : 'amt-expense';
    
    const classTag = t.type === 'income' 
      ? `<span class="tag-pill tag-income">Income</span>`
      : (t.classification === 'need' 
        ? `<span class="tag-pill tag-need">Need</span>` 
        : `<span class="tag-pill tag-want">Want</span>`);

    ledgerContainer.innerHTML += `
      <div class="ledger-row">
        <div class="col-date">${formatDate(t.date)}</div>
        <div class="col-desc" title="${t.description}">${t.description}</div>
        <div class="col-cat">
          <span class="material-symbols-outlined" style="color: ${catConfig.color}; font-size:18px;">${catConfig.icon}</span>
          <span>${t.category}</span>
        </div>
        <div class="col-class">${classTag}</div>
        <div class="col-amount ${amountClass}">${sign}${formatCurrency(t.amount)}</div>
        <div class="col-actions">
          <button class="btn-action btn-edit" onclick="editTransaction('${t.id}')" title="Edit row">
            <span class="material-symbols-outlined">edit</span>
          </button>
          <button class="btn-action btn-delete" onclick="deleteTransaction('${t.id}')" title="Delete row">
            <span class="material-symbols-outlined">delete</span>
          </button>
        </div>
      </div>
    `;
  });
}

window.editTransaction = function(id) {
  const tx = state.transactions.find(t => t.id === id);
  if (!tx) return;

  DOM.txEditId.value = tx.id;
  DOM.txDescription.value = tx.description;
  DOM.txAmount.value = tx.amount;
  DOM.txType.value = tx.type;
  DOM.txDate.value = tx.date;
  
  populateCategoryDropdown(tx.type, tx.category);
  
  if (tx.type === 'expense') {
    const rNode = document.querySelector(`input[name="tx-classification"][value="${tx.classification}"]`);
    if (rNode) rNode.checked = true;
  }

  DOM.txModalTitle.textContent = 'Edit Transaction Log';
  openModal(DOM.txModal);
};

window.deleteTransaction = function(id) {
  if (confirm('Are you sure you want to delete this transaction entry?')) {
    state.transactions = state.transactions.filter(t => t.id !== id);
    saveAppState();
    renderAll();
  }
};

// --- 4. BUDGETS LOGIC & VIEWS ---
function renderBudgets() {
  DOM.globalBudgetInput.value = state.budget.global;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const expenses = state.transactions.filter(t => {
    const d = new Date(t.date);
    return t.type === 'expense' && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalSpent = expenses.reduce((sum, t) => sum + t.amount, 0);
  const globalLimit = state.budget.global || CONFIG.defaultBudget;
  const globalPct = Math.round((totalSpent / globalLimit) * 100);

  DOM.budgetRatioText.innerHTML = `<strong>${formatCurrency(totalSpent)}</strong> / ${formatCurrency(globalLimit)}`;
  DOM.budgetPercentageBadge.textContent = `${globalPct}%`;
  
  const progFill = DOM.globalBudgetProgressBar;
  progFill.style.width = `${Math.min(globalPct, 100)}%`;
  
  progFill.className = 'progress-bar-fill';
  if (globalPct >= 100) {
    progFill.classList.add('progress-danger');
    DOM.budgetPercentageBadge.style.backgroundColor = 'var(--danger)';
  } else if (globalPct >= 80) {
    progFill.classList.add('progress-warn');
    DOM.budgetPercentageBadge.style.backgroundColor = 'var(--warning)';
  } else {
    DOM.budgetPercentageBadge.style.backgroundColor = 'var(--primary)';
  }

  const inputs = DOM.categoryBudgetInputs.querySelectorAll('.cat-budget-input');
  inputs.forEach(input => {
    const cat = input.getAttribute('data-category');
    input.value = state.budget.categories[cat] || '';
  });

  const catSpent = {};
  expenses.forEach(t => {
    catSpent[t.category] = (catSpent[t.category] || 0) + t.amount;
  });

  const progressContainer = DOM.categoryProgressContainer;
  progressContainer.innerHTML = '';

  Object.keys(CONFIG.categories).forEach(cat => {
    if (cat === 'Part-time Income') return;
    
    const catLimit = state.budget.categories[cat];
    if (!catLimit) return; 

    const spent = catSpent[cat] || 0;
    const catPct = Math.round((spent / catLimit) * 100);
    const catConf = CONFIG.categories[cat];
    
    let progressColorClass = '';
    if (catPct >= 100) progressColorClass = 'progress-danger';
    else if (catPct >= 80) progressColorClass = 'progress-warn';

    progressContainer.innerHTML += `
      <div class="cat-progress-item">
        <div class="cat-progress-header">
          <span class="cat-name-box">
            <span class="material-symbols-outlined cat-icon" style="color: ${catConf.color}">${catConf.icon}</span>
            <span>${cat}</span>
          </span>
          <span class="cat-progress-vals">
            <strong>${formatCurrency(spent)}</strong> of ${formatCurrency(catLimit)} (${catPct}%)
          </span>
        </div>
        <div class="progress-bar-container">
          <div class="progress-bar-fill ${progressColorClass}" style="width: ${Math.min(catPct, 100)}%; background: ${catPct < 80 ? catConf.color : ''}"></div>
        </div>
      </div>
    `;
  });

  if (progressContainer.children.length === 0) {
    progressContainer.innerHTML = `
      <div class="empty-ledger" style="padding: 30px 10px;">
        <span class="material-symbols-outlined">settings_suggest</span>
        <p>No category-specific budgets are set up yet.</p>
      </div>
    `;
  }
}

// --- 5. BILL SPLITTER LOGIC ---
function renderSplitterFormState() {
  DOM.splitMethod.addEventListener('change', toggleUnequalSplitInputs);
}

function toggleUnequalSplitInputs() {
  const method = DOM.splitMethod.value;
  const membersVal = DOM.billMembers.value.trim();
  
  if (method === 'unequal') {
    if (!membersVal) {
      alert('Please specify roommate names first to create custom split ratios.');
      DOM.splitMethod.value = 'equal';
      return;
    }
    DOM.unequalSplitsWrapper.classList.remove('hide');
    renderCustomPercentageInputs(membersVal);
  } else {
    DOM.unequalSplitsWrapper.classList.add('hide');
  }
}

function renderCustomPercentageInputs(membersStr) {
  const members = parseRoommates(membersStr);
  const container = DOM.customPercentageInputs;
  container.innerHTML = '';

  const evenShare = Math.floor(100 / members.length);
  let remainder = 100 % members.length;

  members.forEach((m, idx) => {
    const pct = evenShare + (idx < remainder ? 1 : 0);
    container.innerHTML += `
      <div class="custom-split-row">
        <label for="pct-${idx}">${m}</label>
        <div class="input-with-symbol">
          <input type="number" id="pct-${idx}" data-member="${m}" class="roommate-percent-input" min="0" max="100" value="${pct}" step="1">
          <span style="position:absolute; right:12px; color:var(--text-muted)">%</span>
        </div>
      </div>
    `;
  });

  const inputs = container.querySelectorAll('.roommate-percent-input');
  const calcSum = () => {
    let sum = 0;
    inputs.forEach(i => sum += parseInt(i.value) || 0);
    DOM.percentSumVal.textContent = sum;
    if (sum === 100) {
      DOM.percentageSumStatus.className = 'percentage-sum-status valid';
    } else {
      DOM.percentageSumStatus.className = 'percentage-sum-status invalid';
    }
  };

  inputs.forEach(i => i.addEventListener('input', calcSum));
  calcSum();
}

function handleBillSplitSubmit(e) {
  e.preventDefault();
  
  const description = DOM.billName.value.trim();
  const total = parseFloat(DOM.billTotalAmount.value);
  const payer = DOM.billPayer.value.trim();
  const roommatesStr = DOM.billMembers.value.trim();
  const method = DOM.splitMethod.value;

  if (!description || isNaN(total) || !payer || !roommatesStr) {
    alert('Please fill out all fields.');
    return;
  }

  const roommates = parseRoommates(roommatesStr);
  
  const normalizedPayer = roommates.find(r => r.toLowerCase() === payer.toLowerCase());
  if (!normalizedPayer) {
    alert(`The payer "${payer}" must be included in the roommate list if they split the costs.`);
    return;
  }

  let splits = [];
  const symbol = getCurrencySymbol();
  let shareText = `🧾 BILL SPLIT: ${description}\n`;
  shareText += `Total Paid: ${symbol}${total.toFixed(2)} by ${normalizedPayer}\n`;
  shareText += `----------------------------\n`;

  if (method === 'equal') {
    const shareAmt = total / roommates.length;
    roommates.forEach(r => {
      if (r.toLowerCase() !== normalizedPayer.toLowerCase()) {
        splits.push({ member: r, amount: shareAmt, text: `owes ${normalizedPayer} ${formatCurrency(shareAmt)}` });
        shareText += `• ${r} owes ${normalizedPayer} ${symbol}${shareAmt.toFixed(2)}\n`;
      }
    });
  } else {
    const percentInputs = DOM.customPercentageInputs.querySelectorAll('.roommate-percent-input');
    let totalPct = 0;
    const percentages = {};
    
    percentInputs.forEach(input => {
      const m = input.getAttribute('data-member');
      const val = parseInt(input.value) || 0;
      percentages[m] = val;
      totalPct += val;
    });

    if (totalPct !== 100) {
      alert(`The split percentage sum is currently ${totalPct}%. It must equal 100% to calculate.`);
      return;
    }

    roommates.forEach(r => {
      if (r.toLowerCase() !== normalizedPayer.toLowerCase()) {
        const pct = percentages[r] || 0;
        const shareAmt = (pct / 100) * total;
        if (shareAmt > 0) {
          splits.push({ member: r, amount: shareAmt, text: `owes ${normalizedPayer} ${formatCurrency(shareAmt)} (${pct}%)` });
          shareText += `• ${r} owes ${normalizedPayer} ${symbol}${shareAmt.toFixed(2)} (${pct}%)\n`;
        }
      }
    });
  }

  DOM.resultBillName.textContent = description;
  DOM.resultBillTotal.textContent = formatCurrency(total);
  DOM.resultBillPayer.textContent = normalizedPayer;
  DOM.resultBillCount.textContent = roommates.length;
  
  DOM.sharesListContainer.innerHTML = '';
  splits.forEach(s => {
    DOM.sharesListContainer.innerHTML += `
      <div class="share-item">
        <span class="share-member">${s.member}</span>
        <span class="share-instruction">owes <strong>${normalizedPayer}</strong> ${formatCurrency(s.amount)}</span>
      </div>
    `;
  });

  DOM.shareableSplitText.textContent = shareText;
  DOM.splitterEmptyState.classList.add('hide');
  DOM.splitterResults.classList.remove('hide');
}

function parseRoommates(str) {
  return str.split(',').map(m => m.trim()).filter(m => m.length > 0);
}

// --- 6. RENDER SAVINGS VAULT ---
function renderSavingsGoals() {
  const container = DOM.savingsGoalsGrid;
  container.innerHTML = '';

  if (state.goals.length === 0) {
    container.innerHTML = `
      <div class="empty-ledger" style="grid-column: 1 / -1; width: 100%;">
        <span class="material-symbols-outlined">ads_click</span>
        <p>Your Savings Vault is empty. Set your first savings goal!</p>
      </div>
    `;
    return;
  }

  state.goals.forEach(goal => {
    const pct = Math.round((goal.current / goal.target) * 100);
    const targetDate = new Date(goal.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    
    container.innerHTML += `
      <div class="goal-card glass">
        <div class="goal-progress-bg" style="height: ${Math.min(pct, 100)}%"></div>
        
        <div class="goal-card-header">
          <h3>${goal.name}</h3>
          <button class="btn-delete-goal" onclick="deleteGoal('${goal.id}')" title="Delete target">
            <span class="material-symbols-outlined" style="font-size:18px;">delete</span>
          </button>
        </div>
        
        <div class="goal-visual">
          <div class="goal-numbers">
            <span class="current">${formatCurrency(goal.current)}</span>
            <span class="target">Target: ${formatCurrency(goal.target)}</span>
          </div>
          <div class="goal-progress-meter">
            <div class="goal-progress-fill" style="width: ${Math.min(pct, 100)}%"></div>
          </div>
        </div>
        
        <div class="goal-details">
          <span>${pct}% completed</span>
          <span class="goal-date-box">
            <span class="material-symbols-outlined" style="font-size:14px;">calendar_month</span>
            <span>By ${targetDate}</span>
          </span>
        </div>
        
        <div class="goal-actions">
          <button class="btn btn-secondary btn-icon" onclick="openFundModal('${goal.id}', 'withdraw')" ${goal.current <= 0 ? 'disabled' : ''}>
            <span>Withdraw</span>
          </button>
          <button class="btn btn-primary btn-icon" onclick="openFundModal('${goal.id}', 'deposit')" ${goal.current >= goal.target ? 'disabled' : ''}>
            <span>Deposit</span>
          </button>
        </div>
      </div>
    `;
  });
}

window.deleteGoal = function(id) {
  const gIndex = state.goals.findIndex(g => g.id === id);
  if (gIndex === -1) return;
  
  const goalName = state.goals[gIndex].name;
  const currentAllocation = state.goals[gIndex].current;
  
  let msg = `Are you sure you want to remove the goal "${goalName}"?`;
  if (currentAllocation > 0) {
    msg += `\nDoing so will return the allocated $${currentAllocation} back into your cash balance.`;
  }
  
  if (confirm(msg)) {
    state.goals.splice(gIndex, 1);
    saveAppState();
    renderAll();
  }
};

window.openFundModal = function(id, action) {
  const goal = state.goals.find(g => g.id === id);
  if (!goal) return;

  DOM.fundGoalId.value = goal.id;
  DOM.fundActionType.value = action;
  
  DOM.fundContextText.innerHTML = `Goal: <strong>${goal.name}</strong><br>Allocated: ${formatCurrency(goal.current)} of ${formatCurrency(goal.target)}`;
  
  let lifetimeIncome = 0;
  let lifetimeExpenses = 0;
  state.transactions.forEach(t => {
    if (t.type === 'income') lifetimeIncome += t.amount;
    else lifetimeExpenses += t.amount;
  });
  let totalAllocatedToGoals = state.goals.reduce((sum, g) => sum + g.current, 0);
  let availableCash = lifetimeIncome - lifetimeExpenses - totalAllocatedToGoals;

  DOM.fundAmount.value = '';

  if (action === 'deposit') {
    DOM.fundModalTitle.textContent = 'Add Saving Funds';
    DOM.fundAmountLabel.textContent = 'Amount to Deposit';
    DOM.fundAvailableHint.textContent = `Available cash: ${formatCurrency(availableCash)}`;
    DOM.fundSubmitBtn.textContent = 'Complete Deposit';
    const remainingToTarget = goal.target - goal.current;
    DOM.fundAmount.setAttribute('max', Math.min(availableCash, remainingToTarget));
  } else {
    DOM.fundModalTitle.textContent = 'Withdraw Goal Funds';
    DOM.fundAmountLabel.textContent = 'Amount to Withdraw';
    DOM.fundAvailableHint.textContent = `Allocated to target: ${formatCurrency(goal.current)}`;
    DOM.fundSubmitBtn.textContent = 'Complete Withdrawal';
    DOM.fundAmount.setAttribute('max', goal.current);
  }

  openModal(DOM.goalFundModal);
};

// --- 7. HEURISTIC SMART INSIGHTS ---
function renderInsights() {
  const container = DOM.insightsContainer;
  container.innerHTML = '';

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyExpenses = state.transactions.filter(t => {
    const d = new Date(t.date);
    return t.type === 'expense' && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalSpent = monthlyExpenses.reduce((sum, t) => sum + t.amount, 0);
  const globalLimit = state.budget.global;

  const insights = [];

  if (state.transactions.length === 0) {
    insights.push({
      type: 'normal',
      icon: 'playlist_add',
      title: 'Get started, scholar!',
      desc: 'Your ledger is currently empty. Use the "+ Quick Log" button at the top to record your first transaction.'
    });
  }

  if (totalSpent > globalLimit) {
    insights.push({
      type: 'warning',
      icon: 'warning',
      title: 'Monthly budget exceeded!',
      desc: `You have spent ${formatCurrency(totalSpent)} which is above your global budget of ${formatCurrency(globalLimit)}.`
    });
  } else if (totalSpent >= globalLimit * 0.85) {
    insights.push({
      type: 'warning',
      icon: 'notifications_active',
      title: 'Approaching monthly cap',
      desc: `You've utilized ${Math.round((totalSpent/globalLimit)*100)}% of your monthly budget limit.`
    });
  }

  let wantsAmt = 0;
  let needsAmt = 0;
  monthlyExpenses.forEach(t => {
    if (t.classification === 'want') wantsAmt += t.amount;
    else needsAmt += t.amount;
  });
  const totalTracked = wantsAmt + needsAmt;
  if (totalTracked > 0) {
    const wantsPct = (wantsAmt / totalTracked) * 100;
    if (wantsPct > 45) {
      insights.push({
        type: 'tip',
        icon: 'emoji_objects',
        title: 'High discretionary spendings',
        desc: `Wants represent ${Math.round(wantsPct)}% of your monthly spendings. Cook at home or limit entertainment to save money.`
      });
    }
  }

  const catSpent = {};
  monthlyExpenses.forEach(t => {
    catSpent[t.category] = (catSpent[t.category] || 0) + t.amount;
  });

  Object.keys(state.budget.categories).forEach(cat => {
    const limit = state.budget.categories[cat];
    const spent = catSpent[cat] || 0;
    if (limit && spent > limit) {
      insights.push({
        type: 'warning',
        icon: 'campaign',
        title: `Over budget on ${cat}!`,
        desc: `You've spent ${formatCurrency(spent)} on ${cat}, exceeding your ${formatCurrency(limit)} limit.`
      });
    }
  });

  state.goals.forEach(goal => {
    const pct = goal.current / goal.target;
    if (pct >= 0.85 && pct < 1) {
      insights.push({
        type: 'success',
        icon: 'golf_course',
        title: `Goal almost reached!`,
        desc: `Your savings target "${goal.name}" is ${Math.round(pct*100)}% complete. Add final touches to unlock it!`
      });
    }
  });

  if (insights.length === 0 && state.transactions.length > 0) {
    insights.push({
      type: 'normal',
      icon: 'sentiment_very_satisfied',
      title: 'Finances in check!',
      desc: 'All spent values are within targets and limits. Keep up the clean work, scholar!'
    });
  }

  insights.forEach(ins => {
    let typeClass = 'insight-normal';
    if (ins.type === 'warning') typeClass = 'insight-warning';
    else if (ins.type === 'success') typeClass = 'insight-success';
    else if (ins.type === 'tip') typeClass = 'insight-tip';

    container.innerHTML += `
      <div class="insight-item ${typeClass}">
        <div class="insight-icon-box">
          <span class="material-symbols-outlined">${ins.icon}</span>
        </div>
        <div class="insight-details">
          <h4>${ins.title}</h4>
          <p>${ins.desc}</p>
        </div>
      </div>
    `;
  });
}

// --- 8. RENDER PROFILE SETTINGS DETAILS ---
function renderProfileSettingsTab() {
  DOM.settingsUserName.textContent = activeUser;
  DOM.settingsUserAvatar.textContent = state.avatarEmoji || '🎓';
  DOM.settingsUserBio.value = state.bio || '';
  if (DOM.settingsUserYear) DOM.settingsUserYear.value = state.academicYear || 'Sophomore';

  // Highlight active emoji btn
  document.querySelectorAll('.emoji-btn').forEach(btn => {
    if (btn.getAttribute('data-emoji') === (state.avatarEmoji || '🎓')) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  const userRecord = usersDatabase.find(u => u.username.toLowerCase() === activeUser.toLowerCase());
  if (userRecord) {
    DOM.settingsUserEmail.value = userRecord.email || 'N/A';
    DOM.settingsUserDate.value = userRecord.registeredAt 
      ? new Date(userRecord.registeredAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      : 'N/A';
  }

  // Pre-load current currency selector preference
  DOM.currencySelector.value = state.currency || 'USD';

  // Highlight active theme color dot matching hue preference
  const activeHue = state.primaryHue || 250;
  document.querySelectorAll('.color-dot').forEach(dot => {
    if (dot.getAttribute('data-hue') == activeHue) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

// --- DRAWING: 1. TREND LINE CHART ---
function drawTrendChart() {
  const container = DOM.trendSvg;
  if (!container || container.clientWidth === 0) return;

  container.innerHTML = '';
  
  const width = container.clientWidth;
  const height = container.clientHeight;
  container.setAttribute('viewBox', `0 0 ${width} ${height}`);

  const dates = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().split('T')[0]);
  }

  const dailyExp = Array(7).fill(0);
  const dailyInc = Array(7).fill(0);

  state.transactions.forEach(t => {
    const idx = dates.indexOf(t.date);
    if (idx !== -1) {
      if (t.type === 'expense') {
        dailyExp[idx] += t.amount;
      } else {
        dailyInc[idx] += t.amount;
      }
    }
  });

  const maxVal = Math.max(...dailyExp, ...dailyInc, 100) * 1.15; 
  const margin = { top: 20, right: 30, bottom: 35, left: 45 };
  const graphWidth = width - margin.left - margin.right;
  const graphHeight = height - margin.top - margin.bottom;

  container.innerHTML += `
    <defs>
      <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.3"></stop>
        <stop offset="100%" stop-color="var(--primary)" stop-opacity="0"></stop>
      </linearGradient>
    </defs>
  `;

  const steps = 3;
  const symbol = getCurrencySymbol();
  for (let i = 0; i <= steps; i++) {
    const val = (maxVal / steps) * i;
    const y = margin.top + graphHeight - (val / maxVal) * graphHeight;
    
    container.innerHTML += `<line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" class="chart-grid-line"></line>`;
    container.innerHTML += `<text x="${margin.left - 10}" y="${y + 4}" class="chart-label-text chart-y-label">${symbol}${Math.round(val)}</text>`;
  }

  const pointsExp = [];
  const pointsInc = [];

  dates.forEach((d, idx) => {
    const x = margin.left + (idx / 6) * graphWidth;
    
    const yExp = margin.top + graphHeight - (dailyExp[idx] / maxVal) * graphHeight;
    pointsExp.push({ x, y: yExp, val: dailyExp[idx], date: d });

    const yInc = margin.top + graphHeight - (dailyInc[idx] / maxVal) * graphHeight;
    pointsInc.push({ x, y: yInc, val: dailyInc[idx], date: d });

    const dateObj = new Date(d);
    const labelStr = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    container.innerHTML += `<text x="${x}" y="${height - 10}" class="chart-label-text">${labelStr}</text>`;
  });

  let pathExpStr = '';
  let pathAreaStr = `M ${pointsExp[0].x} ${margin.top + graphHeight} `;
  let pathIncStr = '';

  pointsExp.forEach((p, idx) => {
    const action = idx === 0 ? 'M' : 'L';
    pathExpStr += `${action} ${p.x} ${p.y} `;
    pathAreaStr += `L ${p.x} ${p.y} `;
  });
  pathAreaStr += `L ${pointsExp[6].x} ${margin.top + graphHeight} Z`;

  pointsInc.forEach((p, idx) => {
    const action = idx === 0 ? 'M' : 'L';
    pathIncStr += `${action} ${p.x} ${p.y} `;
  });

  if (state.transactions.length > 0) {
    container.innerHTML += `<path d="${pathAreaStr}" class="chart-area"></path>`;
  }
  container.innerHTML += `<path d="${pathExpStr}" class="chart-line" style="stroke: var(--danger); filter: drop-shadow(0px 4px 8px rgba(239, 68, 68, 0.25));"></path>`;
  container.innerHTML += `<path d="${pathIncStr}" class="chart-line" style="stroke: var(--success); filter: drop-shadow(0px 4px 8px rgba(16, 185, 129, 0.25));"></path>`;

  pointsExp.forEach(p => {
    container.innerHTML += `
      <circle cx="${p.x}" cy="${p.y}" r="4" class="chart-point" style="fill: var(--danger)">
        <title>${formatDate(p.date)}: Spent ${formatCurrency(p.val)}</title>
      </circle>
    `;
  });
  pointsInc.forEach(p => {
    container.innerHTML += `
      <circle cx="${p.x}" cy="${p.y}" r="4" class="chart-point" style="fill: var(--success)">
        <title>${formatDate(p.date)}: Earned ${formatCurrency(p.val)}</title>
      </circle>
    `;
  });
}

// --- DRAWING: 2. DONUT SHARE CHART ---
function drawCategoryDonut() {
  const svg = DOM.categoryDonutSvg;
  const legend = DOM.categoryLegendList;
  if (!svg || !legend) return;

  svg.innerHTML = '';
  legend.innerHTML = '';

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const expenses = state.transactions.filter(t => {
    const d = new Date(t.date);
    return t.type === 'expense' && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const categoryTotals = {};
  let grandTotal = 0;

  expenses.forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    grandTotal += t.amount;
  });

  if (grandTotal === 0) {
    svg.innerHTML = `<circle cx="80" cy="80" r="50" fill="none" stroke="var(--border-color)" stroke-width="14"></circle>`;
    DOM.topCategoryLbl.textContent = 'None';
    legend.innerHTML = '<li class="donut-legend-item">No expenditure logs this month</li>';
    return;
  }

  const sortedCats = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  DOM.topCategoryLbl.textContent = sortedCats[0][0];

  const cx = 80;
  const cy = 80;
  const r = 50;
  const circumference = 2 * Math.PI * r; 

  let accumulatedPercentage = 0;

  sortedCats.forEach(([cat, amt]) => {
    const config = CONFIG.categories[cat] || CONFIG.categories['Other'];
    const pct = amt / grandTotal;
    
    const dashArray = circumference;
    const dashOffset = circumference - (pct * circumference);
    const rotationAngle = (accumulatedPercentage * 360) - 90;

    svg.innerHTML += `
      <circle class="donut-slice" cx="${cx}" cy="${cy}" r="${r}" 
              fill="none" 
              stroke="${config.color}" 
              stroke-dasharray="${dashArray}" 
              stroke-dashoffset="${dashOffset}" 
              transform="rotate(${rotationAngle}, ${cx}, ${cy})">
        <title>${cat}: ${formatCurrency(amt)} (${Math.round(pct * 100)}%)</title>
      </circle>
    `;

    legend.innerHTML += `
      <li class="donut-legend-item" onclick="highlightCategoryFilter('${cat}')">
        <div class="legend-label-group">
          <span class="legend-square" style="background-color: ${config.color}"></span>
          <span>${cat}</span>
        </div>
        <span class="legend-val">${Math.round(pct*100)}%</span>
      </li>
    `;

    accumulatedPercentage += pct;
  });
}

window.highlightCategoryFilter = function(cat) {
  switchTab('transactions');
  DOM.txFilterCategory.value = cat;
  renderLedger();
};

// --- EVENT LISTENERS INITIALIZATION ---
function setupEventListeners() {
  // Theme Toggler
  DOM.themeToggle.addEventListener('click', toggleTheme);
  
  // Sidebar footer user-profile redirects to Settings Tab (avoid triggering on logout btn click)
  DOM.profileTriggerBtn.addEventListener('click', (e) => {
    if (e.target.closest('#logout-btn')) return;
    switchTab('profile');
  });

  // Logout Trigger
  DOM.logoutBtn.addEventListener('click', logoutUserSession);

  // Authentication Forms Submit
  DOM.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    verifyUserLogin(DOM.loginUsername.value, DOM.loginPassword.value);
  });

  DOM.registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    registerNewUser(
      DOM.registerEmail.value,
      DOM.registerUsername.value,
      DOM.registerPassword.value,
      DOM.registerConfirmPassword.value
    );
  });

  // Settings Toggles & Triggers
  DOM.currencySelector.addEventListener('change', () => {
    state.currency = DOM.currencySelector.value;
    saveAppState();
    renderAll();
  });

  DOM.settingsUserBio.addEventListener('input', () => {
    state.bio = DOM.settingsUserBio.value;
    saveAppState();
  });

  if (DOM.settingsUserYear) {
    DOM.settingsUserYear.addEventListener('change', () => {
      state.academicYear = DOM.settingsUserYear.value;
      saveAppState();
      if (DOM.userRoleLbl) DOM.userRoleLbl.textContent = state.academicYear;
    });
  }

  // Click delegation for Emoji avatar selection
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.emoji-btn');
    if (btn) {
      document.querySelectorAll('.emoji-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const emoji = btn.getAttribute('data-emoji');
      state.avatarEmoji = emoji || '🎓';
      saveAppState();
      DOM.userAvatar.textContent = state.avatarEmoji;
      DOM.settingsUserAvatar.textContent = state.avatarEmoji;
    }
  });

  DOM.btnLoadDemo.addEventListener('click', () => {
    if (confirm('Load demo transactions, savings goals, and category spend limits to your dashboard?')) {
      const activeCurr = state.currency || 'USD';
      const activeHue = state.primaryHue || 250;
      const activeBio = state.bio || '';
      
      state = JSON.parse(JSON.stringify(MOCK_DATA));
      state.currency = activeCurr; // Retain current preferences
      state.primaryHue = activeHue;
      state.bio = activeBio;
      
      saveAppState();
      renderAll();
      alert('Demo dataset imported successfully!');
    }
  });

  DOM.btnClearData.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all transactions, goals, and budget settings? This action is irreversible.')) {
      const activeCurr = state.currency || 'USD';
      const activeHue = state.primaryHue || 250;
      
      state = JSON.parse(JSON.stringify(CLEAN_SLATE_DATA));
      state.currency = activeCurr; 
      state.primaryHue = activeHue;
      state.bio = '';
      
      saveAppState();
      renderAll();
      alert('Workspace reset successfully!');
    }
  });

  // Color dots accent themes selector bindings
  document.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      const hue = dot.getAttribute('data-hue');
      state.primaryHue = parseInt(hue) || 250;
      document.documentElement.style.setProperty('--primary-hue', state.primaryHue);
      saveAppState();
      
      // Re-draw charts to adapt line/donut stroke accents
      drawTrendChart();
      drawCategoryDonut();
    });
  });

  // MODALS SHOW/HIDE SYSTEM
  DOM.quickAddBtn.addEventListener('click', () => {
    DOM.txEditId.value = '';
    DOM.txForm.reset();
    initDateInputDefault();
    populateCategoryDropdown('expense');
    DOM.txModalTitle.textContent = 'Log Transaction';
    openModal(DOM.txModal);
  });

  DOM.addTxBtn.addEventListener('click', () => {
    DOM.txEditId.value = '';
    DOM.txForm.reset();
    initDateInputDefault();
    populateCategoryDropdown('expense');
    DOM.txModalTitle.textContent = 'Log Transaction';
    openModal(DOM.txModal);
  });

  DOM.addGoalBtn.addEventListener('click', () => {
    DOM.goalForm.reset();
    initGoalDateDefault();
    openModal(DOM.goalModal);
  });

  DOM.txModalClose.addEventListener('click', () => closeModal(DOM.txModal));
  DOM.goalModalClose.addEventListener('click', () => closeModal(DOM.goalModal));
  DOM.goalFundClose.addEventListener('click', () => closeModal(DOM.goalFundModal));

  [DOM.txModal, DOM.goalModal, DOM.goalFundModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  // SUBMITS
  DOM.txForm.addEventListener('submit', handleTransactionSubmit);
  DOM.goalForm.addEventListener('submit', handleGoalSubmit);
  DOM.goalFundForm.addEventListener('submit', handleFundTransferSubmit);
  DOM.budgetLimitsForm.addEventListener('submit', handleBudgetSettingsSubmit);
  DOM.billSplitterForm.addEventListener('submit', handleBillSplitSubmit);

  // SEARCH AND FILTERS (LEDGER)
  DOM.txSearchInput.addEventListener('input', renderLedger);
  DOM.txFilterType.addEventListener('change', renderLedger);
  DOM.txFilterCategory.addEventListener('change', renderLedger);
  DOM.txSortBy.addEventListener('change', renderLedger);

  // COPY Split receipt share text
  DOM.copySplitBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(DOM.shareableSplitText.textContent);
    const copyLabel = DOM.copySplitBtn.querySelector('span:not(.material-symbols-outlined)');
    copyLabel.textContent = 'Copied!';
    setTimeout(() => {
      copyLabel.textContent = 'Copy Text';
    }, 2000);
  });
}

function initDateInputDefault() {
  DOM.txDate.value = new Date().toISOString().split('T')[0];
}

function initGoalDateDefault() {
  const future = new Date();
  future.setMonth(future.getMonth() + 3);
  DOM.goalDate.value = future.toISOString().split('T')[0];
}

function openModal(modal) {
  modal.classList.add('active');
}

window.closeModal = function(modal) {
  if (typeof modal === 'string') {
    const el = document.getElementById(modal);
    if (el) el.classList.remove('active');
  } else if (modal && modal.classList) {
    modal.classList.remove('active');
  }
};

// --- SUBMIT FORM IMPLEMENTATIONS ---

function handleTransactionSubmit(e) {
  e.preventDefault();
  
  const id = DOM.txEditId.value;
  const description = DOM.txDescription.value.trim();
  const amount = parseFloat(DOM.txAmount.value);
  const type = DOM.txType.value;
  const category = DOM.txCategory.value;
  const date = DOM.txDate.value;
  
  let classification = 'need';
  if (type === 'expense') {
    const checkedClass = document.querySelector('input[name="tx-classification"]:checked');
    if (checkedClass) classification = checkedClass.value;
  }

  if (!description || isNaN(amount) || amount <= 0 || !category || !date) {
    alert('Please enter valid fields.');
    return;
  }

  if (id) {
    const tIndex = state.transactions.findIndex(t => t.id === id);
    if (tIndex !== -1) {
      state.transactions[tIndex] = { id, description, amount, type, category, date, classification };
    }
  } else {
    const newTx = {
      id: 'tx-' + Date.now(),
      description,
      amount,
      type,
      category,
      date,
      classification
    };
    state.transactions.push(newTx);
  }

  saveAppState();
  renderAll();
  closeModal(DOM.txModal);
}

function handleBudgetSettingsSubmit(e) {
  e.preventDefault();
  
  const globalVal = parseFloat(DOM.globalBudgetInput.value);
  if (isNaN(globalVal) || globalVal <= 0) {
    alert('Please insert a valid global monthly budget.');
    return;
  }

  state.budget.global = globalVal;
  
  const inputs = DOM.categoryBudgetInputs.querySelectorAll('.cat-budget-input');
  state.budget.categories = {};

  inputs.forEach(input => {
    const cat = input.getAttribute('data-category');
    const val = parseFloat(input.value);
    if (!isNaN(val) && val > 0) {
      state.budget.categories[cat] = val;
    }
  });

  saveAppState();
  renderAll();
  alert('Budget configurations updated successfully!');
}

function handleGoalSubmit(e) {
  e.preventDefault();

  const name = DOM.goalName.value.trim();
  const target = parseFloat(DOM.goalTarget.value);
  const initial = parseFloat(DOM.goalInitial.value) || 0;
  const date = DOM.goalDate.value;

  if (!name || isNaN(target) || target <= 0 || !date) {
    alert('Please fill out savings goal fields properly.');
    return;
  }

  if (initial > 0) {
    let lifetimeIncome = 0;
    let lifetimeExpenses = 0;
    state.transactions.forEach(t => {
      if (t.type === 'income') lifetimeIncome += t.amount;
      else lifetimeExpenses += t.amount;
    });
    let totalAllocatedToGoals = state.goals.reduce((sum, g) => sum + g.current, 0);
    let availableCash = lifetimeIncome - lifetimeExpenses - totalAllocatedToGoals;

    if (initial > availableCash) {
      alert(`Insufficient cash balance! You have only $${availableCash.toFixed(2)} available for deposits.`);
      return;
    }
    if (initial > target) {
      alert('Initial deposit cannot exceed target savings amount.');
      return;
    }
  }

  const newGoal = {
    id: 'goal-' + Date.now(),
    name,
    target,
    current: initial,
    date
  };

  state.goals.push(newGoal);
  saveAppState();
  renderAll();
  closeModal(DOM.goalModal);
}

function handleFundTransferSubmit(e) {
  e.preventDefault();

  const goalId = DOM.fundGoalId.value;
  const action = DOM.fundActionType.value;
  const amt = parseFloat(DOM.fundAmount.value);

  if (isNaN(amt) || amt <= 0) {
    alert('Please insert a valid currency quantity.');
    return;
  }

  const goal = state.goals.find(g => g.id === goalId);
  if (!goal) return;

  if (action === 'deposit') {
    let lifetimeIncome = 0;
    let lifetimeExpenses = 0;
    state.transactions.forEach(t => {
      if (t.type === 'income') lifetimeIncome += t.amount;
      else lifetimeExpenses += t.amount;
    });
    let totalAllocatedToGoals = state.goals.reduce((sum, g) => sum + g.current, 0);
    let availableCash = lifetimeIncome - lifetimeExpenses - totalAllocatedToGoals;

    if (amt > availableCash) {
      alert(`Insufficient cash balance to allocate! Available cash: ${formatCurrency(availableCash)}`);
      return;
    }

    if (goal.current + amt > goal.target) {
      alert(`Deposit exceeds the goal limit! You only need ${formatCurrency(goal.target - goal.current)} to complete this goal.`);
      return;
    }

    goal.current += amt;
  } else {
    if (amt > goal.current) {
      alert('Cannot withdraw more than the currently allocated funds.');
      return;
    }
    goal.current -= amt;
  }

  saveAppState();
  renderAll();
  closeModal(DOM.goalFundModal);
}

// --- UTILITIES ---
function NumberToLocaleStringPolyfill(val, locale, options) {
  return Number(val).toLocaleString(locale, options);
}
