fetch('data/events.json')
  .then((res) => res.json())
  .then((events) => {
    const signups = listSignups();
    document.getElementById('list').innerHTML = events
      .map((e) => {
        const people = signups.filter((s) => s.eventId === e.id);
        return `
          <div class="card">
            <h2>${e.book}</h2>
            <p>已報名 ${countSignups(e.id, signups)} / 名額 ${e.capacity}</p>
            <ul>${people.map((p) => `<li>${p.name}（${p.studentId}）</li>`).join('') || '<li>還沒有人報名</li>'}</ul>
          </div>`;
      })
      .join('');
  });
