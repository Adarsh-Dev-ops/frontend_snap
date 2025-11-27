// LOGIN FORM
document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if(data.success){
      alert("Login successful!");
      // Redirect to upload/home section
      window.location.href = "#upload";
    } else {
      alert("Login failed: " + data.message);
    }
  });
});

// SIGN-UP FORM
document.getElementById("signupForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  fetch("/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  })
  .then(res => res.json())
  .then(data => {
    if(data.success){
      alert("Sign-Up successful! You can now log in.");
    } else {
      alert("Sign-Up failed: " + data.message);
    }
  });
});
