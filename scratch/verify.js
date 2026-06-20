/**
 * Verification Script for Chillar student expense tracker computations
 * and strict user account validation rules (email, username, password complexity).
 */

const assert = require('assert').strict;

console.log('--------------------------------------------------');
console.log('CHILLAR COMPREHENSIVE VALIDATION VERIFIER');
console.log('--------------------------------------------------');

// --- 1. Test Hashing ---
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return hash.toString(16);
}

function testHashing() {
  console.log('Running test: Simple Password Hashing...');
  const h1 = simpleHash('scholar123');
  const h2 = simpleHash('scholar123');
  assert.equal(h1, h2, 'Hashing should be deterministic');
  console.log('✓ Hashing Consistency Passed.');
}

// --- 2. Test Registration & Login Logic ---
let mockUsersDatabase = [];

function registerUserMock(email, username, password, confirmPassword) {
  const normEmail = email.trim().toLowerCase();
  const normUser = username.trim();

  // 1. Email authenticity domain validator
  const emailParts = normEmail.split('@');
  if (emailParts.length !== 2) return { success: false, err: 'Invalid email address format' };
  
  const domain = emailParts[1];
  const allowedProviders = ['gmail.com', 'outlook.com', 'yahoo.com', 'hotmail.com', 'proton.me', 'protonmail.com', 'icloud.com', 'live.com', 'aol.com'];
  const isEdu = domain.endsWith('.edu') || domain.endsWith('.ac.in') || domain.endsWith('.edu.in');
  const isStandard = allowedProviders.includes(domain) || domain.endsWith('.org') || domain.endsWith('.net');
  
  if (!isEdu && !isStandard) {
    return { success: false, err: 'Invalid email domain' };
  }

  // 2. Username complexity check (. and _ only)
  const usernameRegex = /^[a-zA-Z0-9._]+$/;
  if (normUser.length < 3) return { success: false, err: 'Username too short' };
  if (!usernameRegex.test(normUser)) {
    return { success: false, err: 'Username contains forbidden characters' };
  }

  // 3. Password complexity checks
  if (password.length < 8) return { success: false, err: 'Password too short' };
  if (!/[A-Z]/.test(password)) return { success: false, err: 'Password missing uppercase' };
  if (!/[a-z]/.test(password)) return { success: false, err: 'Password missing lowercase' };
  if (!/[0-9]/.test(password)) return { success: false, err: 'Password missing number' };
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return { success: false, err: 'Password missing special character' };

  if (password !== confirmPassword) return { success: false, err: 'Passwords do not match' };
  
  const usernameExists = mockUsersDatabase.some(u => u.username.toLowerCase() === normUser.toLowerCase());
  if (usernameExists) return { success: false, err: 'Duplicate username' };

  mockUsersDatabase.push({
    email: normEmail,
    username: normUser,
    passwordHash: simpleHash(password)
  });
  return { success: true };
}

function testValidationRules() {
  console.log('Running test: Strict Account Validation Rules...');
  mockUsersDatabase = []; // Reset

  // Success case: valid email, allowed username characters (dots/underscores), complex password
  let res = registerUserMock('student@gmail.com', 'scholar.spender_99', 'Password123!', 'Password123!');
  assert.equal(res.success, true);
  assert.equal(mockUsersDatabase.length, 1);

  // Success case: student university domain (.edu)
  res = registerUserMock('student@stanford.edu', 'scholar_univ', 'SecurePass456#', 'SecurePass456#');
  assert.equal(res.success, true);

  // Failure: Invalid Email Domain
  res = registerUserMock('student@fakeaddress.xyz', 'student1', 'Password123!', 'Password123!');
  assert.equal(res.success, false);
  assert.equal(res.err, 'Invalid email domain');

  // Failure: Username contains hyphen (forbidden special char)
  res = registerUserMock('student@gmail.com', 'scholar-spender', 'Password123!', 'Password123!');
  assert.equal(res.success, false);
  assert.equal(res.err, 'Username contains forbidden characters');

  // Failure: Username contains exclamation mark
  res = registerUserMock('student@gmail.com', 'scholar spender!', 'Password123!', 'Password123!');
  assert.equal(res.success, false);
  assert.equal(res.err, 'Username contains forbidden characters');

  // Failure: Password missing Uppercase
  res = registerUserMock('student2@gmail.com', 'scholar2', 'password123!', 'password123!');
  assert.equal(res.success, false);
  assert.equal(res.err, 'Password missing uppercase');

  // Failure: Password missing Lowercase
  res = registerUserMock('student2@gmail.com', 'scholar2', 'PASSWORD123!', 'PASSWORD123!');
  assert.equal(res.success, false);
  assert.equal(res.err, 'Password missing lowercase');

  // Failure: Password missing Number
  res = registerUserMock('student2@gmail.com', 'scholar2', 'Password!!!', 'Password!!!');
  assert.equal(res.success, false);
  assert.equal(res.err, 'Password missing number');

  // Failure: Password missing Special Char
  res = registerUserMock('student2@gmail.com', 'scholar2', 'Password123', 'Password123');
  assert.equal(res.success, false);
  assert.equal(res.err, 'Password missing special character');

  console.log('✓ Strict Account Validation Rules Passed.');
}

// --- 3. Test Multi-User Data Isolation ---
const mockLocalStorage = {};

function saveStateMock(activeUser, stateData) {
  const key = `chillar_state_${activeUser}`;
  mockLocalStorage[key] = JSON.stringify(stateData);
}

function loadStateMock(activeUser) {
  const key = `chillar_state_${activeUser}`;
  const data = mockLocalStorage[key];
  return data ? JSON.parse(data) : null;
}

function testUserDataIsolation() {
  console.log('Running test: User Profile Data Isolation...');
  const stateUserA = {
    primaryHue: 250,
    bio: 'CS Student',
    academicYear: 'Sophomore',
    avatarEmoji: '💻',
    transactions: [{ id: 'tx-1', amount: 50 }]
  };
  const stateUserB = {
    primaryHue: 150,
    bio: 'Economics Student',
    academicYear: 'Senior',
    avatarEmoji: '🍕',
    transactions: [{ id: 'tx-2', amount: 400 }]
  };

  saveStateMock('UserA', stateUserA);
  saveStateMock('UserB', stateUserB);

  const loadedA = loadStateMock('UserA');
  const loadedB = loadStateMock('UserB');

  assert.equal(loadedA.bio, 'CS Student');
  assert.equal(loadedA.academicYear, 'Sophomore');
  assert.equal(loadedA.avatarEmoji, '💻');
  assert.equal(loadedA.primaryHue, 250);
  assert.equal(loadedB.bio, 'Economics Student');
  assert.equal(loadedB.academicYear, 'Senior');
  assert.equal(loadedB.avatarEmoji, '🍕');
  assert.equal(loadedB.primaryHue, 150);
  assert.notEqual(loadedA.transactions[0].id, loadedB.transactions[0].id);

  console.log('✓ User Profile Data Isolation Passed.');
}

// --- 4. Test Localized Currency Formatting ---
function formatCurrency(val, currencyCode) {
  const map = {
    'USD': { symbol: '$', locale: 'en-US' },
    'INR': { symbol: '₹', locale: 'en-IN' }
  };
  const cfg = map[currencyCode] || map['USD'];
  return cfg.symbol + Number(val).toLocaleString(cfg.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function testCurrency() {
  console.log('Running test: Currency Symbols...');
  const inr = formatCurrency(5000, 'INR');
  assert.ok(inr.includes('₹'));
  const usd = formatCurrency(5000, 'USD');
  assert.ok(usd.includes('$'));
  console.log('✓ Currency Symbols Passed.');
}

// Execute tests
try {
  testHashing();
  testValidationRules();
  testUserDataIsolation();
  testCurrency();
  console.log('--------------------------------------------------');
  console.log('ALL COMPUTATIONAL & STRICTOR VALIDATIONS PASSED!');
  console.log('--------------------------------------------------');
  process.exit(0);
} catch (error) {
  console.error('❌ TEST FAILURE DETECTED:', error.message);
  process.exit(1);
}
