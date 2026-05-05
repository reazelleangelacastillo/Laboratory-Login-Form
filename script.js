function showLogin() {
  document.getElementById('loginForm').classList.remove('hidden');
  document.getElementById('signupForm').classList.add('hidden');
}

function showSignup() {
  document.getElementById('signupForm').classList.remove('hidden');
  document.getElementById('loginForm').classList.add('hidden');
}

function validEmail(email) {
  return email.includes('@') && email.includes('.');
}

/* SIGNUP */
document.getElementById('signupForm').onsubmit = function(e) {
  e.preventDefault();

  var name = document.getElementById('name').value.trim();
  var email = document.getElementById('signupEmail').value.trim();
  var pass = document.getElementById('signupPassword').value.trim();

  if (name === '') {
    alert('Name is required');
    return;
  }

  if (email === '' || !validEmail(email)) {
    alert('Please enter a valid email');
    return;
  }

  if (pass.length < 6) {
    alert('Password must be at least 6 characters');
    return;
  }

  var user = {
    name: name,
    email: email,
    password: pass
  };

  localStorage.setItem('user', JSON.stringify(user));

  document.getElementById('name').value = '';
  document.getElementById('signupEmail').value = '';
  document.getElementById('signupPassword').value = '';

  showLogin();
};

/* LOGIN */
document.getElementById('loginForm').onsubmit = function(e) {
  e.preventDefault();

  var email = document.getElementById('loginEmail').value.trim();
  var pass = document.getElementById('loginPassword').value.trim();

  var user = JSON.parse(localStorage.getItem('user'));

  if (user && user.email === email && user.password === pass) {
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';

    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('welcomeBox').classList.remove('hidden');

    document.getElementById('welcomeText').innerText =
      'Welcome, ' + user.name + '! 💖';
  } else {
    alert('Invalid email or password');
  }
};

/* LOGOUT */
function logout() {
  document.getElementById('welcomeBox').classList.add('hidden');
  document.getElementById('loginForm').classList.remove('hidden');
}