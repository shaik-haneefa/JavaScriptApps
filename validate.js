function validation() {
  // get input values
  let username = document.getElementById("username").value;
  let password = document.getElementById("pass").value;
  let confirmPassword = document.getElementById("cnfpass").value;

  // regex: at least one lowercase, one uppercase, one number
  let regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,12}$/;

  // username validation
  if (username === "") {
    alert("Please enter username");
    return false;
  }

  // password empty check
  if (password === "") {
    alert("Please enter password");
    return false;
  }

  // password length check
  if (password.length < 8 || password.length > 12) {
    alert("Password must be 8 to 12 characters long");
    return false;
  }

  // password pattern check
  if (!regex.test(password)) {
    alert("Password must contain uppercase, lowercase letters and numbers");
    return false;
  }

  // confirm password check
  if (confirmPassword === "") {
    alert("Please confirm your password");
    return false;
  }

  // password match check
  if (password !== confirmPassword) {
    alert("Password and Confirm Password do not match");
    return false;
  }

  // all validations passed
  return true;
}
