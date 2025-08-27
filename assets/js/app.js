document.addEventListener("DOMContentLoaded", () => {
  const roomsContainer = document.getElementById("rooms-container");

  // This is where we will fetch data from our new backend API
  async function fetchRooms() {
    try {
      const response = await fetch(
        "http://localhost/hotel/backend/api/rooms.php"
      ); // We will create this file next!
      if (!response.ok) {
        throw new Error("Failed to fetch rooms.");
      }
      const rooms = await response.json();

      // Loop through the rooms and create an HTML card for each one
      rooms.forEach((room) => {
        const roomCard = document.createElement("div");
        roomCard.className = "room-card";
        // CORRECT - USES REAL PROPERTY NAMES FROM YOUR DATABASE
        roomCard.innerHTML = `
    <h3>${room.type}</h3>
    <p>Bedding: ${room.bedding}</p>
`;
        roomsContainer.appendChild(roomCard);
      });
    } catch (error) {
      console.error("Error fetching rooms:", error);
      roomsContainer.innerHTML =
        "<p>Could not load rooms. Please try again later.</p>";
    }
  }

  fetchRooms();
});
