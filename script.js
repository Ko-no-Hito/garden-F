document.querySelectorAll('.butterfly').forEach(function (el) {
  el.addEventListener('mouseover', function () {
    el.style.left = Math.random()*800+'px';   // 左から 800px までの位置へ
    el.style.top  = Math.random()*400+'px';   // 上から 400px までの位置へ
  });
});

document.querySelectorAll('.foo').forEach(function (el) {
  el.addEventListener('mouseover', function () {
    el.style.left = (400+Math.random()*400)+'px';
    el.style.top  = (260+Math.random()*40)+'px';
  });
});