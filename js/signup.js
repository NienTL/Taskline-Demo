const eventId = new URLSearchParams(location.search).get('event');

document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  saveSignup({
    eventId,
    name: document.getElementById('name').value,
    studentId: document.getElementById('studentId').value,
  });
  document.getElementById('message').textContent = '報名成功！';
  e.target.reset();
});
