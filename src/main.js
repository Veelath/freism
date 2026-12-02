// TODO: replace with your real group members. Put images in public/members/
const members = [
  { name: 'Member 1 Full Name', img: '/members/member1.svg' },
  { name: 'Member 2 Full Name', img: '/members/member2.svg' },
  { name: 'Member 3 Full Name', img: '/members/member3.svg' },
  { name: 'Member 4 Full Name', img: '/members/member4.svg' },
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
