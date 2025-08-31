// Add simple click behavior for "Start now" buttons
document.querySelectorAll('.explore-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert("Let's explore this idea!");
  });
});