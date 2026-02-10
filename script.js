const carButtons = document.querySelectorAll('.car');
const requestBtn = document.getElementById('requestRide');
const statusText = document.getElementById('status');

let selectedCar = null;

// Select car
carButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    carButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedCar = btn.dataset.car;
  });
});

// Request ride
requestBtn.addEventListener('click', () => {
  const pickup = document.getElementById('pickup').value;
  const destination = document.getElementById('destination').value;

  if (!pickup || !destination || !selectedCar) {
    alert('Please fill all fields and select a car');
    return;
  }

  statusText.innerText = `🚕 ${selectedCar} is finding a driver...`;

  setTimeout(() => {
    statusText.innerText = '👤 Driver assigned. Arriving in 3 minutes...';
  }, 2000);

  setTimeout(() => {
    statusText.innerText = '✅ Driver has arrived. Enjoy your ride!';
  }, 5000);
});
