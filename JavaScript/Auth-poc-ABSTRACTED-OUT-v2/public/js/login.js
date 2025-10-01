document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  // Clear previous results
  document.getElementById("result").textContent = "";
  document.getElementById("error").textContent = "";

  // Get form values
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Login failed");
    }

    // Show the token or any success message
    document.getElementById(
      "result"
    ).textContent = `Success! Token: ${data.token}`;
  } catch (err) {
    document.getElementById("error").textContent = err.message;
  }
});
