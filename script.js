let noClicks = 0;

function start() {
  const name = document.getElementById('name').value.trim();
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const age = parseInt(document.getElementById('age').value);

  // if (!name || !gender || !age) {
  //   return;
  // }

  document.getElementById('form').classList.add('hidden');
  document.getElementById('greeting1').classList.add('hidden');

  if (gender === 'male') {
    let pronoun = age < 25 ? 'Em' : (age <= 26 ? 'Bạn' : 'Anh');
    document.getElementById('greeting2').innerText = `${pronoun} ${name}, đồng ý làm người yêu Trung nha?`;
    document.getElementById('question').classList.remove('hidden');

    // Yes button
    document.getElementById('yesBtn').onclick = () => {
      document.getElementById('question').classList.add('hidden');
      document.getElementById('celebrate').style.display = 'block';
    };

    // No button behavior
    const noBtn = document.getElementById('noBtn');
    noBtn.onmouseover = () => {
      if (!/Mobi|Android/i.test(navigator.userAgent)) {
        noBtn.style.position = 'absolute';
        noBtn.style.left = Math.random() * window.innerWidth - 100 + 'px';
        noBtn.style.top = Math.random() * window.innerHeight - 100 + 'px';
      }
    };
    noBtn.onclick = () => {
      if (/Mobi|Android/i.test(navigator.userAgent)) {
        noClicks++;
        noBtn.style.transform = `scale(${1 - noClicks * 0.15})`;
        document.getElementById('yesBtn').style.transform = `scale(${1 + noClicks * 0.15})`;
        if (noClicks >= 5) {
          document.getElementById('banner').style.display = 'block';
          noBtn.disabled = true;
          document.getElementById('yesBtn').disabled = true;
        }
      }
    };
    document.getElementById('yesBanner').onclick = () => {
      document.getElementById('question').classList.add('hidden');
      document.getElementById('banner').style.display = 'none';
      document.getElementById('celebrate').style.display = 'block';
    };

  } else {
    document.getElementById('route1').classList.add('hidden');
    document.getElementById('route2').classList.remove('hidden');
  }
}