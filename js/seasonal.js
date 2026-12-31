(() => {
  // Use the application's timezone so every user sees the same season dates.
  function updateSeason() {
    const now = new Date();
    let month;
    let day;
    try {
      const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Lagos', month: 'numeric', day: 'numeric' }).formatToParts(now);
      month = Number(parts.find(part => part.type === 'month').value);
      day = Number(parts.find(part => part.type === 'day').value);
    } catch (_) {
      month = now.getMonth() + 1;
      day = now.getDate();
    }
    document.documentElement.classList.toggle('festive-season', month === 12 || (month === 1 && day < 15));
  }
  updateSeason();
  setInterval(updateSeason, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateSeason(); });
})();
