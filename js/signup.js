const eventId = new URLSearchParams(location.search).get('event');
const button = document.getElementById('submit');
const message = document.getElementById('message');
let currentEvent = null;

/** 額滿時停用送出按鈕並顯示提示 */
function showFull() {
  button.disabled = true;
  message.textContent = '已額滿';
}

fetch('data/events.json')
  .then((res) => res.json())
  .then((events) => {
    currentEvent = events.find((e) => e.id === eventId);
    if (currentEvent && isFull(currentEvent, listSignups())) showFull();
  });

document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  // 送出前再檢查一次：停在頁面期間可能已經被別人報滿
  if (currentEvent && isFull(currentEvent, listSignups())) {
    showFull();
    return;
  }
  saveSignup({
    eventId,
    name: document.getElementById('name').value,
    studentId: document.getElementById('studentId').value,
  });
  message.textContent = '報名成功！';
  e.target.reset();
  if (currentEvent && isFull(currentEvent, listSignups())) showFull();
});
