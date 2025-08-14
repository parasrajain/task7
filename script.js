document.getElementById("loadBtn").addEventListener("click", fetchUsers);

function fetchUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => displayUsers(data))
    .catch(error => console.error("Error fetching users:", error));
}

function displayUsers(users) {
  const container = document.getElementById("userContainer");
  container.innerHTML = ""; 

  users.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("user-card");
    card.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>City:</strong> ${user.address.city}</p>
      <p><strong>Phone:</strong> ${user.phone}</p>
    `;
    container.appendChild(card);
  });
}
