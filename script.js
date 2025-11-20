async function getFlightDetails() {

  const flightNumber = document.getElementById("flightNumber").value.trim();
  const resultDiv = document.getElementById("flightResult");

  if (!flightNumber) {
    resultDiv.style.display = "block";
    resultDiv.innerHTML = "<p>Please enter a flight number.</p>";
    return;
  }

  
  const API_KEY = "7ef8ceccb7d80f05c6c91e6db6c5c82b";

  const url = `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&flight_iata=${flightNumber}`;

  resultDiv.style.display = "block";
  resultDiv.innerHTML = "<p>Loading live flight information...</p>";

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!data.data || data.data.length === 0) {
      resultDiv.innerHTML = "<p>No flight found. Please check the flight number.</p>";
      return;
    }

    const flight = data.data[0];

    resultDiv.innerHTML = `
      <h3>Flight Details</h3>

      <p><span class="label">Flight:</span> ${flight.flight.iata}</p>
      <p><span class="label">Airline:</span> ${flight.airline.name}</p>

      <p><span class="label">From:</span> ${flight.departure.airport}</p>
      <p><span class="label">Scheduled Departure:</span> ${flight.departure.scheduled}</p>
      <p><span class="label">Gate/Terminal:</span> ${flight.departure.terminal || "NA"} / ${flight.departure.gate || "NA"}</p>

      <p><span class="label">To:</span> ${flight.arrival.airport}</p>
      <p><span class="label">Scheduled Arrival:</span> ${flight.arrival.scheduled}</p>
      <p><span class="label">Gate/Terminal:</span> ${flight.arrival.terminal || "NA"} / ${flight.arrival.gate || "NA"}</p>

      <p><span class="label">Status:</span> ${flight.flight_status}</p>

      <p><span class="label">Delay:</span> ${flight.departure.delay || 0} minutes</p>
    `;
  } catch (error) {
    resultDiv.innerHTML = "<p>Unable to load data right now. Please try again.</p>";
    console.error("API Error:", error);
  }
}
