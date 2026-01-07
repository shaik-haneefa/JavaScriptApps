// api calling with async/await
const getDetails = async () => {
  // get elements
  const userid = document.getElementById("userId").value.trim();
  const para = document.getElementById("simple"); // loading text
  const result = document.getElementById("sample"); // result div

  // reset previous output
  result.innerHTML = "";
  para.style.display = "block";

  // validation
  if (!userid) {
    alert("Please enter user id");
    para.style.display = "none";
    return;
  }

  try {
    // fetch user and posts together
    const [userRes, postRes] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userid}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userid}`),
    ]);

    // check HTTP status
    if (!userRes.ok || !postRes.ok) {
      throw new Error("Network error");
    }

    const userData = await userRes.json();
    const postData = await postRes.json();

    // user not found case
    if (!userData || !userData.id) {
      result.innerHTML = `<h3>User not found</h3>`;
      return;
    }

    // build UI
    result.innerHTML = `
      <h2>${userData.name}</h2>
      <p>${userData.email}</p>

      <h3>Posts:</h3>
      <ul>
        ${
          postData.length === 0
            ? "<li>No posts available</li>"
            : postData.map((p) => `<li>${p.title}</li>`).join("")
        }
      </ul>
    `;
  } catch (err) {
    console.error(err);
    result.innerHTML = `<h3>Something went wrong. Try again.</h3>`;
  } finally {
    // always hide loader
    para.style.display = "none";
  }
};
