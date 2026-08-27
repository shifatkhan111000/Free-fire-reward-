const uidInput = document.getElementById('uid');
const error = document.getElementById('error');
const uidScreen = document.getElementById('uidScreen');
const rewardScreen = document.getElementById('rewardScreen');
const doneScreen = document.getElementById('doneScreen');

document.getElementById('continueBtn').addEventListener('click', () => {
  const uid = uidInput.value.trim();

  if (!/^\d{6,15}$/.test(uid)) {
    error.textContent = 'Enter a valid numeric UID.';
    return;
  }

  error.textContent = '';
  document.getElementById('playerUid').textContent = uid;
  uidScreen.classList.add('hidden');
  rewardScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('claimBtn').addEventListener('click', () => {
  const uid = uidInput.value.trim();
  document.getElementById('doneUid').textContent = uid;
  rewardScreen.classList.add('hidden');
  doneScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
