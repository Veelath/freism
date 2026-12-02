// TODO: replace with your real group members. Put images in public/members/
const members = [
  { name: 'Franscine Mae Nailon', img: '/members/franscine.svg' },
  { name: 'Veronica May Modesto', img: '/members/nica.svg' },
  { name: 'Vince Nino Dugho', img: '/members/vince.svg' },

]

document.getElementById('members').innerHTML = members.map((m, i) => `
  <article class="card" style="--d:${i * 0.15}s">
    <div class="num">Member ${i + 1}</div>
    <img src="${m.img}" alt="${m.name}" />
    <h3>${m.name}</h3>
  </article>`).join('')

const stars = document.getElementById('stars')
for (let i = 0; i < 60; i++) {
  const s = document.createElement('i')
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*4}s`
  stars.appendChild(s)
}
const clock = document.getElementById('clock')
setInterval(() => (clock.textContent = new Date().toLocaleTimeString()), 1000)
