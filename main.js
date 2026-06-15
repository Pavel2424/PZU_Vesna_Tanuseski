
  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
  });

  // Hamburger
  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobileMenu');
  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    mob.classList.toggle('open');
  });
  function closeMobile() {
    ham.classList.remove('open');
    mob.classList.remove('open');
  }

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.12 });
  reveals.forEach(r => obs.observe(r));

  // Time slot selection
  document.querySelectorAll('.time-slot:not(.unavailable)').forEach(slot => {
    slot.addEventListener('click', () => {
      document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
    });
  });

  // Set min date to today
  const dateInput = document.getElementById('date');
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  dateInput.min = `${yyyy}-${mm}-${dd}`;

  // Booking submission
  function submitBooking() {
    const fname = document.getElementById('fname').value.trim();
    const lname = document.getElementById('lname').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const selectedSlot = document.querySelector('.time-slot.selected');

    if (!fname || !lname || !phone || !service || !date || !selectedSlot) {
      alert('Ве молиме пополнете ги сите задолжителни полиња и изберете термин.');
      return;
    }

    // Format date in MK
    const d = new Date(date);
    const days = ['Недела','Понеделник','Вторник','Среда','Четврток','Петок','Сабота'];
    const months = ['јануари','февруари','март','април','мај','јуни','јули','август','септември','октомври','ноември','декември'];
    const formatted = `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;

    const btn = document.getElementById('submitBtn');
    btn.textContent = 'Се обработува...';
    btn.disabled = true;

    setTimeout(() => {
      // Save to localStorage
      const booking = {
        name: `${fname} ${lname}`,
        phone, service,
        date: formatted,
        time: selectedSlot.dataset.time,
        note: document.getElementById('note').value,
        submittedAt: new Date().toISOString()
      };
      const bookings = JSON.parse(localStorage.getItem('pzu_bookings') || '[]');
      bookings.push(booking);
      localStorage.setItem('pzu_bookings', JSON.stringify(bookings));

      document.getElementById('confirmDetails').textContent =
        `${fname} ${lname} · ${service} · ${formatted} во ${selectedSlot.dataset.time}`;

      btn.style.display = 'none';
      document.getElementById('successMsg').classList.add('show');
    }, 1200);
  }