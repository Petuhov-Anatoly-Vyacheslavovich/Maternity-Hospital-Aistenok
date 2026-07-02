// ===== ПРЕЛОАДЕР =====
    window.addEventListener('load', () => {
      setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
      }, 1200);
    });

    // ===== НАВИГАЦИЯ =====
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    const progressBar = document.getElementById('progressBar');
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
      // Тень навбара
      if (window.scrollY > 50) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');

      // Прогресс-бар
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / total) * 100;
      progressBar.style.width = progress + '%';

      // Кнопка наверх
      if (window.scrollY > 500) scrollTopBtn.classList.add('visible');
      else scrollTopBtn.classList.remove('visible');

      // Подсветка активной секции
      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) current = section.id;
      });
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
      });
    });

    function scrollToSection(id) {
      document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    }

    // ===== ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ =====
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeToggle.textContent = '☀️';
    }
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      if (current === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
      }
    });

    // ===== INTERSECTION OBSERVER =====
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.id === 'about') animateCounters();
        }
      });
    }, { threshold: 0.15 });
    sections.forEach(section => observer.observe(section));

    // ===== СЧЁТЧИКИ =====
    let countersAnimated = false;
    function animateCounters() {
      if (countersAnimated) return;
      countersAnimated = true;
      document.querySelectorAll('.stat-number').forEach(counter => {
        const target = +counter.dataset.target;
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          counter.textContent = Math.floor(current).toLocaleString('ru-RU');
        }, 16);
      });
    }

    // ===== КАЛЬКУЛЯТОРЫ - ВКЛАДКИ =====
    document.querySelectorAll('.calc-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('panel-' + tab.dataset.tab).classList.add('active');
      });
    });

    // ===== КАЛЬКУЛЯТОР БЕРЕМЕННОСТИ =====
    const babySizes = [
      { weeks: 4, icon: '🌰', name: 'Маковое зёрнышко', size: '1 мм' },
      { weeks: 6, icon: '🫐', name: 'Черника', size: '6 мм' },
      { weeks: 8, icon: '🍇', name: 'Виноградина', size: '1.6 см' },
      { weeks: 10, icon: '🍓', name: 'Клубника', size: '3 см' },
      { weeks: 12, icon: '🍋', name: 'Лайм', size: '5.4 см' },
      { weeks: 16, icon: '🍎', name: 'Яблоко', size: '11.6 см' },
      { weeks: 20, icon: '🍌', name: 'Банан', size: '16.4 см' },
      { weeks: 24, icon: '🌽', name: 'Початок кукурузы', size: '30 см' },
      { weeks: 28, icon: '🍆', name: 'Баклажан', size: '37.6 см' },
      { weeks: 32, icon: '🍈', name: 'Дыня', size: '42.4 см' },
      { weeks: 36, icon: '🥬', name: 'Кочан салата', size: '47.4 см' },
      { weeks: 40, icon: '🍉', name: 'Арбуз', size: '51.2 см' }
    ];

    function calculatePregnancy() {
      const lmp = document.getElementById('lmpDate').value;
      const conception = document.getElementById('conceptionDate').value;
      const result = document.getElementById('pregnancyResult');

      let dueDate, startWeeks;

      if (lmp) {
        const lmpDate = new Date(lmp);
        dueDate = new Date(lmpDate);
        dueDate.setDate(dueDate.getDate() + 280);
        const today = new Date();
        const diffDays = Math.floor((today - lmpDate) / (1000 * 60 * 60 * 24));
        startWeeks = Math.floor(diffDays / 7);
      } else if (conception) {
        const conDate = new Date(conception);
        dueDate = new Date(conDate);
        dueDate.setDate(dueDate.getDate() + 266);
        const today = new Date();
        const diffDays = Math.floor((today - conDate) / (1000 * 60 * 60 * 24));
        startWeeks = Math.floor(diffDays / 7) + 2;
      } else {
        result.innerHTML = '<h3>Результат расчёта</h3><p style="color: #e74c3c; text-align: center; padding: 30px 0;">⚠️ Введите хотя бы одну дату</p>';
        return;
      }

      if (startWeeks < 0) startWeeks = 0;
      if (startWeeks > 42) startWeeks = 42;

      const trimester = startWeeks <= 13 ? 1 : startWeeks <= 27 ? 2 : 3;
      const daysLeft = Math.ceil((dueDate - new Date()) / (1000 * 60 * 60 * 24));

      let baby = babySizes[0];
      for (const size of babySizes) {
        if (startWeeks >= size.weeks) baby = size;
      }

      const options = { day: 'numeric', month: 'long', year: 'numeric' };
      const dueDateStr = dueDate.toLocaleDateString('ru-RU', options);

      result.innerHTML = `
      <h3>✨ Ваш результат</h3>
      <div class="result-highlight">${dueDateStr}</div>
      <div class="result-item">
        <span class="result-label">Предполагаемая дата родов</span>
      </div>
      <div class="result-item">
        <span class="result-label">Текущий срок</span>
        <span class="result-value">${startWeeks} недель</span>
      </div>
      <div class="result-item">
        <span class="result-label">Триместр</span>
        <span class="result-value">${trimester} из 3</span>
      </div>
      <div class="result-item">
        <span class="result-label">Осталось дней</span>
        <span class="result-value">${daysLeft > 0 ? daysLeft : 'Малыш уже здесь! 🎉'}</span>
      </div>
      <div class="baby-size">
        <div class="baby-size-icon">${baby.icon}</div>
        <div class="baby-size-text">
          <strong>Размер малыша: ${baby.name}</strong>
          <span>Примерный размер: ${baby.size}</span>
        </div>
      </div>
    `;
      showToast('✨', 'Расчёт готов', 'Дата родов определена');
    }

    // ===== КАЛЬКУЛЯТОР СТОИМОСТИ =====
    const servicesData = [
      { id: 1, name: 'Консультация акушера-гинеколога', desc: 'Первичный приём, осмотр, назначения', price: 2500 },
      { id: 2, name: 'УЗИ экспертного класса', desc: '3D/4D УЗИ с записью на диск', price: 4500 },
      { id: 3, name: 'Ведение беременности', desc: 'Полный курс до родов', price: 85000 },
      { id: 4, name: 'Роды в индивидуальном зале', desc: 'Персональная бригада врачей', price: 60000 },
      { id: 5, name: 'Партнёрские роды', desc: 'Присутствие супруга', price: 15000 },
      { id: 6, name: 'Эпидуральная анестезия', desc: 'Обезболивание родов', price: 12000 },
      { id: 7, name: 'Кесарево сечение', desc: 'Плановая операция', price: 95000 },
      { id: 8, name: 'Палата стандарт', desc: '2-местная, удобства в номере', price: 3500 },
      { id: 9, name: 'Палата комфорт', desc: '1-местная, балкон, холодильник', price: 6500 },
      { id: 10, name: 'VIP-палата', desc: 'Люкс, персональное меню, няня', price: 15000 },
      { id: 11, name: 'Школа для будущих мам', desc: 'Курс из 8 занятий', price: 8000 },
      { id: 12, name: 'Торжественная выписка', desc: 'Шарики, фото, видео', price: 12000 }
    ];

    const servicesList = document.getElementById('servicesList');
    servicesData.forEach(service => {
      const div = document.createElement('div');
      div.className = 'service-option';
      div.innerHTML = `
      <input type="checkbox" id="service-${service.id}" data-price="${service.price}" data-name="${service.name}">
      <div class="service-option-info">
        <div class="service-option-name">${service.name}</div>
        <div class="service-option-desc">${service.desc}</div>
      </div>
      <div class="service-option-price">${service.price.toLocaleString('ru-RU')} ₽</div>
    `;
      div.addEventListener('click', (e) => {
        if (e.target.tagName !== 'INPUT') {
          const input = div.querySelector('input');
          input.checked = !input.checked;
        }
        div.classList.toggle('selected', div.querySelector('input').checked);
        updateTotal();
      });
      servicesList.appendChild(div);
    });

    function updateTotal() {
      let total = 0;
      const selected = [];
      document.querySelectorAll('#servicesList input:checked').forEach(input => {
        total += +input.dataset.price;
        selected.push({ name: input.dataset.name, price: +input.dataset.price });
      });
      document.getElementById('totalPrice').textContent = total.toLocaleString('ru-RU') + ' ₽';

      const selectedDiv = document.getElementById('selectedServices');
      if (selected.length === 0) {
        selectedDiv.innerHTML = '<p style="color: #7a6470; text-align: center; padding: 20px 0;">Пока ничего не выбрано</p>';
      } else {
        selectedDiv.innerHTML = selected.map(s => `
        <div class="result-item">
          <span class="result-label">${s.name}</span>
          <span class="result-value">${s.price.toLocaleString('ru-RU')} ₽</span>
        </div>
      `).join('');
      }
    }

    // ===== КАЛЬКУЛЯТОР ИМТ =====
    function calculateBMI() {
      const height = parseFloat(document.getElementById('height').value) / 100;
      const weight = parseFloat(document.getElementById('weightBefore').value);
      const week = parseInt(document.getElementById('currentWeek').value) || 0;
      const result = document.getElementById('bmiResult');

      if (!height || !weight) {
        result.innerHTML = '<h3>Результат</h3><p style="color: #e74c3c; text-align: center; padding: 30px 0;">⚠️ Введите рост и вес</p>';
        return;
      }

      const bmi = weight / (height * height);
      let category, color, recommendation, gainNorm;

      if (bmi < 18.5) {
        category = 'Недостаточный вес';
        color = '#3498db';
        recommendation = 'Рекомендуемая прибавка: 12.5–18 кг за всю беременность';
        gainNorm = { min: 0.5, max: 0.7 };
      } else if (bmi < 25) {
        category = 'Нормальный вес';
        color = '#2ecc71';
        recommendation = 'Рекомендуемая прибавка: 11.5–16 кг за всю беременность';
        gainNorm = { min: 0.35, max: 0.5 };
      } else if (bmi < 30) {
        category = 'Избыточный вес';
        color = '#f39c12';
        recommendation = 'Рекомендуемая прибавка: 7–11.5 кг за всю беременность';
        gainNorm = { min: 0.23, max: 0.35 };
      } else {
        category = 'Ожирение';
        color = '#e74c3c';
        recommendation = 'Рекомендуемая прибавка: 5–9 кг за всю беременность';
        gainNorm = { min: 0.17, max: 0.27 };
      }

      const minGain = (gainNorm.min * week).toFixed(1);
      const maxGain = (gainNorm.max * week).toFixed(1);

      result.innerHTML = `
      <h3>✨ Ваш результат</h3>
      <div class="result-highlight" style="color: ${color}; -webkit-text-fill-color: ${color};">${bmi.toFixed(1)}</div>
      <div class="result-item">
        <span class="result-label">Категория ИМТ</span>
        <span class="result-value" style="color: ${color};">${category}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Рекомендация</span>
      </div>
      <p style="color: #5a4a52; line-height: 1.6; margin: 10px 0;">${recommendation}</p>
      ${week > 0 ? `
        <div class="result-item">
          <span class="result-label">На сроке ${week} нед. норма прибавки</span>
          <span class="result-value">${minGain}–${maxGain} кг</span>
        </div>
      ` : ''}
      <p style="margin-top: 15px; font-size: 0.85rem; color: #7a6470;">
        💡 Точные рекомендации даст ваш врач с учётом индивидуальных особенностей.
      </p>
    `;
      showToast('⚖️', 'ИМТ рассчитан', `Ваш индекс: ${bmi.toFixed(1)}`);
    }

    // ===== FAQ =====
    document.querySelectorAll('.faq-question').forEach(q => {
      q.addEventListener('click', () => {
        const item = q.parentElement;
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    });

    // ===== МОДАЛЬНОЕ ОКНО =====
    function openModal() {
      document.getElementById('modal').classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    function closeModal() {
      document.getElementById('modal').classList.remove('active');
      document.body.style.overflow = '';
    }
    document.getElementById('modal').addEventListener('click', (e) => {
      if (e.target.id === 'modal') closeModal();
    });

    function handleModalSubmit(e) {
      e.preventDefault();
      closeModal();
      showToast('✅', 'Заявка отправлена!', 'Мы свяжемся с вами в течение 15 минут');
      e.target.reset();
    }

    // ===== TOAST =====
    function showToast(icon, title, message) {
      const container = document.getElementById('toastContainer');
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = `
      <div class="toast-icon">${icon}</div>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
      </div>
    `;
      container.appendChild(toast);
      setTimeout(() => toast.classList.add('show'), 10);
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
      }, 3500);
    }

    // ===== ФОРМА КОНТАКТОВ =====
    function handleSubmit(e) {
      e.preventDefault();
      showToast('✅', 'Сообщение отправлено!', 'Мы ответим в ближайшее время');
      e.target.reset();
    }

    // ===== ПАРАЛЛАКС =====
    document.addEventListener('mousemove', (e) => {
      const shapes = document.querySelectorAll('.shape');
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      shapes.forEach((shape, i) => {
        const factor = (i + 1) * 0.5;
        shape.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    });

    // Закрытие модалки по Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
