const phrases = [
    "building responsive interfaces...",
    "learning the cloud, one quest at a time...",
    "tracking markets on the side..."
  ];
  const el = document.getElementById('typed');
  let p = 0, c = 0, deleting = false;

  function tick(){
    const text = phrases[p];
    if(!deleting){
      el.textContent = text.slice(0, c+1);
      c++;
      if(c === text.length){
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
    } else {
      el.textContent = text.slice(0, c-1);
      c--;
      if(c === 0){
        deleting = false;
        p = (p+1) % phrases.length;
      }
    }
    setTimeout(tick, deleting ? 28 : 48);
  }
  tick();

  // reveal-on-scroll for section heads
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('section').forEach(sec => {
    sec.style.opacity = 0;
    sec.style.transform = 'translateY(18px)';
    sec.style.transition = 'opacity .6s ease, transform .6s ease';
    observer.observe(sec);
  });
