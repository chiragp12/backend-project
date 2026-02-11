const form = document.querySelector('#registerForm');

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // ✅ FIXED
  const formData = new FormData(form);

  const data = {
    name: formData.get("name"),
    age: formData.get("age"),
    email: formData.get("email"),
    password: formData.get("password"),

  };

  try {
    const res = await fetch("http://localhost:8000/api/v2/student/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (res.ok) {
      alert("Registered Successfully ✅");
      form.reset();
      window.location.href = "/login.html";
    } else {
      alert(result.message || "Error");
    }

  } catch (err) {
    console.error(err);
    alert("Server error");
  }
});




