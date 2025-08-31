var students = JSON.parse(localStorage.getItem("data")) || [];

// -------- Signup --------
function signup() {
  var firstName = document.getElementById("fName").value;
  var lastName = document.getElementById("lName").value;
  var age = document.getElementById("age").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  // Check duplicate email
  for (let i = 0; i < students.length; i++) {
    if (students[i].email === email) {
      alert("Email already exists!");
      return;
    }
  }

  var stdData = { firstName, lastName, age, email, password };
  students.push(stdData);

  localStorage.setItem("data", JSON.stringify(students));
  alert("Signup successful!");
  window.location.href = "login.html";
}

// -------- Login --------
function login() {
  var loginEmail = document.getElementById("loginEmail").value;
  var loginPassword = document.getElementById("loginPassword").value;

  var getData = JSON.parse(localStorage.getItem("data")) || [];

  for (var i = 0; i < getData.length; i++) {
    if (getData[i].email === loginEmail && getData[i].password === loginPassword) {
      localStorage.setItem("currentUser", JSON.stringify({ validUser: getData[i] }));
      window.location.href = "home.html";
      return;
    }
  }

  alert("Invalid email or password!");
}

// -------- Home (Blog) --------
function getUser() {
  let user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    document.body.innerHTML = "<h3>No user logged in. Please login first.</h3>";
    return;
  }

  let leftdiv = document.getElementById("left");
  let rightdiv = document.getElementById("right");

  leftdiv.innerHTML = `
    <h3>User Info</h3>
    <p><strong>First Name:</strong> ${user.validUser.firstName}</p>
    <p><strong>Last Name:</strong> ${user.validUser.lastName}</p>
    <p><strong>Age:</strong> ${user.validUser.age}</p>
    <p><strong>Email:</strong> ${user.validUser.email}</p>
  `;
}

// -------- Logout --------
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}