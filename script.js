function submitForm() {
  let username = document.getElementById("username").value;
  let pwd = document.getElementById("password").value;
  let cpwd = document.getElementById("confirmPassword").value;
  let mobile = document.getElementById("mobile").value;

  // username check
  if (username.trim() === "") {
    alert("Username is required");
    return;
  }

  // password check
  if (pwd.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  // password match check
  if (pwd !== cpwd) {
    alert("Passwords do not match");
    return;
  }

  // mobile validation
  if (!/^[0-9]{10}$/.test(mobile)) {
    alert("Enter valid 10-digit mobile number");
    return;
  }

  alert("Registration Successful!");
}
