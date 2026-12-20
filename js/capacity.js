/** 某場活動目前的報名人數 */
function countSignups(eventId, signups) {
  return signups.filter((s) => s.eventId === eventId).length;
}

/** 是否額滿 */
function isFull(event, signups) {
  return countSignups(event.id, signups) >= event.capacity;
}
