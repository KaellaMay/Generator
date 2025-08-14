async function fetchRandomUser() {
  try {
    const response = await fetch('https://randomuser.me/api/');
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    const user = data.results[0];

    // Display user info
    document.getElementById('user-image').src = user.picture.large;
    document.getElementById('user-name').textContent = `${user.name.first} ${user.name.last}`;
    document.getElementById('user-email').textContent = user.email;
    document.getElementById('user-location').textContent = user.location.country;
  } catch (error) {
    console.error("Error fetching user:", error);
  }
}

// Event listener for button click
document.getElementById('generate-btn').addEventListener('click', fetchRandomUser);

// Fetch initial user on page load
fetchRandomUser();
