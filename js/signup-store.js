const KEY = 'signups';

/** 讀出所有報名 */
function listSignups() {
  return JSON.parse(localStorage.getItem(KEY) || '[]');
}

/** 儲存一筆報名：{ eventId, name, studentId } */
function saveSignup(signup) {
  const all = listSignups();
  all.push(signup);
  localStorage.setItem(KEY, JSON.stringify(all));
}
