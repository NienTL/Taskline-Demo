fetch('data/events.json')
  .then((res) => res.json())
  .then((events) => {
    document.getElementById('events').innerHTML = events
      .map((e) => `
        <div class="card">
          <h2>${e.book}</h2>
          <p>${e.date}・${e.place}・名額 ${e.capacity} 人</p>
          <a class="button" href="signup.html?event=${e.id}">報名</a>
        </div>`)
      .join('');
  });
