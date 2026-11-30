/* ============================================================
   Event-Taste — style.css (полная версия)
   Тёмная тема · сайдбар слева · слайдер · анимации
   ============================================================ */

:root {
  --dark: #0a0a0a;
  --black: #000000;
  --gold: #d4af37;
  --white: #ffffff;
  --gray: #e0e0e0;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  background-color: var(--dark);
  color: var(--white);
  font-family: 'Montserrat', sans-serif;
  overflow-x: hidden;
}

a { text-decoration: none; color: inherit; }
ul { list-style: none; }
img { max-width: 100%; display: block; }

/* --- Боковая панель (слева) --- */
.sidebar {
  position: fixed;
  top: 0; left: 0; bottom: 0;
  width: 280px;
  background-color: var(--black);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 40px 30px;
  z-index: 1000;
  border-right: 1px solid #222;
}

.logo {
  font-family: 'Playfair Display', serif;
  font-size: 1.6rem;
  color: var(--white);
  text-transform: uppercase;
  letter-spacing: 2px;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: 40px;
}
.nav a {
  color: var(--gray);
  font-weight: 500;
  transition: color 0.3s;
  text-transform: uppercase;
  font-size: 0.9rem;
}
.nav a:hover,
.nav a.active { color: var(--gold); }

.sidebar-bottom {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sidebar-phone {
  color: var(--gold);
  font-weight: 700;
  font-size: 1.1rem;
}

/* --- Кнопки --- */
.btn {
  display: inline-block;
  padding: 12px 24px;
  background: var(--gold);
  color: var(--black);
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.85rem;
  border: none;
  border-radius: 2px;
  cursor: pointer;
  transition: transform 0.2s, background 0.3s;
}
.btn:hover { transform: scale(1.05); background: #b89a2b; }
.btn-outline {
  background: transparent;
  border: 1px solid var(--gold);
  color: var(--gold);
  text-align: center;
}
.btn-outline:hover { background: var(--gold); color: var(--black); }

/* --- Бургер --- */
.burger {
  display: none;
  position: fixed;
  top: 20px; right: 20px;
  z-index: 1010;
  background: rgba(0,0,0,0.7);
  border: none;
  border-radius: 4px;
  padding: 10px;
  cursor: pointer;
}
.burger span {
  display: block;
  width: 26px;
  height: 2px;
  background: var(--white);
  margin: 6px 0;
}

/* --- Контент справа от панели --- */
.content {
  margin-left: 280px;
  min-height: 100vh;
}

.container {
  max-width: 1150px;
  margin: 0 auto;
  padding: 0 40px;
}

/* --- Hero со слайдером --- */
.hero {
  position: relative;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.hero-slide {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transition: opacity 1.2s ease-in-out;
  z-index: 0;
}
.hero-slide.active { opacity: 1; }

.hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  padding: 0 20px;
}
.hero-tag {
  text-transform: uppercase;
  letter-spacing: 4px;
  color: var(--gray);
  font-size: 0.75rem;
  margin-bottom: 16px;
}
.hero h1 {
  font-family: 'Playfair Display', serif;
  font-size: 3.2rem;
  line-height: 1.1;
  margin-bottom: 24px;
}
.hero-text {
  color: var(--gray);
  max-width: 600px;
  margin: 0 auto 32px;
  line-height: 1.6;
}

.hero-dots {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  z-index: 3;
}
.hero-dots button {
  width: 12px;
  height: 12px;
  background: var(--gray);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  padding: 0;
  transition: background 0.3s;
}
.hero-dots button.active { background: var(--gold); }

/* --- Секции и анимация появления --- */
.section { padding: 80px 0; }

.js-on .section {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}
.js-on .section.visible {
  opacity: 1;
  transform: translateY(0);
}

.section-tag {
  color: var(--gold);
  text-transform: uppercase;
  letter-spacing: 3px;
  font-size: 0.8rem;
  margin-bottom: 8px;
}
h2 {
  font-family: 'Playfair Display', serif;
  font-size: 2.2rem;
  margin-bottom: 20px;
}

/* --- О нас --- */
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}
.about-img img {
  width: 100%;
  border-radius: 4px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}
.about-text p { color: var(--gray); }
.about-stats {
  display: flex;
  gap: 30px;
  margin-top: 24px;
  font-size: 0.95rem;
}
.about-stats strong {
  display: block;
  font-size: 1.6rem;
  color: var(--gold);
  font-family: 'Playfair Display', serif;
}
.about-stats span { color: var(--gray); }

/* --- Меню --- */
.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
  margin-top: 40px;
}
.card {
  background: #111;
  border: 1px solid #333;
  overflow: hidden;
  border-radius: 4px;
  transition: transform 0.3s, border-color 0.3s;
}
.card:hover {
  transform: translateY(-6px);
  border-color: var(--gold);
}
.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
.card-body { padding: 16px; }
.card-line {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 8px;
}
.card h3 { font-size: 1.2rem; }
.price { color: var(--gold); font-weight: 700; white-space: nowrap; }
.card-body p { font-size: 0.9rem; color: var(--gray); }

/* --- Галерея --- */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 40px;
}
.gallery-grid img {
  width: 100%;
  aspect-ratio: 1/1;
  object-fit: cover;
  border-radius: 4px;
  transition: transform 0.3s;
}
.gallery-grid img:hover { transform: scale(1.03); }

/* --- Контакты --- */
.contacts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}
.contact-line { font-size: 1.15rem; margin-top: 12px; }
.contact-line a {
  color: var(--gold);
  transition: opacity 0.3s;
}
.contact-line a:hover { opacity: 0.8; }

.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.form input, .form textarea {
  padding: 14px;
  background: #111;
  border: 1px solid #333;
  color: var(--white);
  border-radius: 4px;
  font-family: inherit;
  resize: vertical;
}
.form input::placeholder, .form textarea::placeholder { color: #888; }
.form input:focus, .form textarea:focus {
  outline: none;
  border-color: var(--gold);
}

/* --- Подвал --- */
.footer {
  padding: 24px 40px;
  text-align: center;
  color: #888;
  border-top: 1px solid #222;
}

/* --- Мобильная версия --- */
@media (max-width: 820px) {
  .sidebar {
    left: -300px;
    width: 280px;
    transition: left 0.3s;
  }
  .sidebar.open { left: 0; }
  .content { margin-left: 0; }
  .burger { display: block; }

  .about-grid,
  .contacts-grid { grid-template-columns: 1fr; gap: 30px; }

  .gallery-grid { grid-template-columns: repeat(2, 1fr); }

  .hero h1 { font-size: 2.2rem; }
  h2 { font-size: 1.8rem; }

  .section { padding: 60px 0; }
  .container { padding: 0 20px; }
}