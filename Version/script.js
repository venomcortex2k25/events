



// Example JS for mission buttons
document.getElementById('decodeBtn').addEventListener('click', () => {
  alert('Mission: Decode activated!');
});

document.getElementById('defendBtn').addEventListener('click', () => {
  alert('Mission: Defend activated!');
});

document.getElementById('dominateBtn').addEventListener('click', () => {
  alert('Mission: Dominate activated!');
});


// Placeholder function for event modals
function openModal(eventId) {
  switch(eventId) {
    case 'ff':
      alert('Garena X (Free Fire) event details coming soon!');
      break;
    case 'photo':
      alert('Symbiotic Shots (Photography) event details coming soon!');
      break;
    case 'meme':
      alert('Toxic Triva (Meme Creation) event details coming soon!');
      break;
    case 'mini':
      alert('Strike Zone (Mini to Win) event details coming soon!');
      break;
    default:
      alert('Event details not found.');
  }
}
