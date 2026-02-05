// Form Handling
document.getElementById('flightSearchForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;
  const departure = document.getElementById('departure').value;
  const passengers = document.getElementById('passengers').value;
  
  if (from && to && departure) {
    console.log('Searching flights:', { from, to, departure, passengers });
    alert(`Search completed!\nFrom: ${from}\nTo: ${to}\nDate: ${departure}\nPassengers: ${passengers}`);
  } else {
    alert('Please fill in all required fields!');
  }
});