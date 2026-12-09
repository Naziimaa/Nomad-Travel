const CURRENCY_SYMBOLS = {
  USD: '$',
  KGS: 'сом',
  EUR: '€',
  RUB: '₽',
};

const I18N = {
  ru: {
    navTours: 'Туры',
    navCars: 'Авто',
    navMap: 'Карта',
    loginBtn: 'Войти',
    heroEyebrow: 'Тянь-Шань • Памир-Алай • Кочевой дух',
    heroTitle: 'Откройте горный Кыргызстан в своём ритме',
    heroSubtitle: 'Авторские маршруты к высокогорным озёрам и надёжные внедорожники 4x4 с мгновенным бронированием.',
    exploreTours: 'Смотреть туры',
    exploreCars: 'Выбрать авто',
    statBookings: 'Оформлено броней',
    statAltitude: 'Высота озера Сон-Куль',
    statFleet: 'Автопарк для горных дорог',
    mapSectionTitle: 'Карта ключевых точек',
    mapSectionSubtitle: 'Нажмите на Иссык-Куль, Ала-Арчу или Сон-Куль, чтобы обновить координаты и описание.',
    spotIssykKul: 'Иссык-Куль',
    spotAlaArcha: 'Ала-Арча',
    spotSongKul: 'Сон-Куль',
    coordsLabel: 'Координаты:',
    toursTitle: 'Популярные туры',
    toursSubtitle: 'Проверенные маршруты с местными гидами и прозрачной ценой.',
    carsTitle: 'Аренда авто',
    carsSubtitle: 'Внедорожники и кроссоверы для поездок по озёрам и перевалам.',
    bookBtn: 'Забронировать',
    bookingsLabel: 'Броней:',
    bookingModalTitle: 'Оформление брони',
    fieldName: 'Ваше имя',
    fieldEmail: 'Электронная почта',
    fieldGuests: 'Количество гостей',
    fieldDays: 'Количество суток',
    bookingTotal: 'Итого:',
    confirmBooking: 'Подтвердить бронь',
    igCaption: 'Войдите, чтобы сохранять маршруты и бронирования',
    sendPasswordBtn: 'Отправить пароль',
    sendCodeBtn: 'Отправить код',
    verifyCodeBtn: 'Войти по коду',
    switchToCode: 'Вход по 6-значному коду',
    switchToPassword: 'Вход по паролю',
    orDivider: 'ИЛИ',
    googleAuthBtn: 'Авторизация через Google',
  },
  kyr: {
    navTours: 'Турлар',
    navCars: 'Унаа',
    navMap: 'Карта',
    loginBtn: 'Кирүү',
    heroEyebrow: 'Теңир-Тоо • Памир-Алай • Көчмөн руху',
    heroTitle: 'Тоолуу Кыргызстанды өз ыргагыңызда ачыңыз',
    heroSubtitle: 'Бийик тоолуу көлдөргө автордук каттамдар жана заматта брондоо менен ишенимдүү 4x4 жол тандабастар.',
    exploreTours: 'Турларды көрүү',
    exploreCars: 'Унаа тандоо',
    statBookings: 'Брондолду',
    statAltitude: 'Соң-Көлдүн бийиктиги',
    statFleet: 'Тоо жолдоруна ылайык унаалар',
    mapSectionTitle: 'Негизги чекиттердин картасы',
    mapSectionSubtitle: 'Координаттарды жана сүрөттөмөнү көрүү үчүн Ысык-Көл, Ала-Арча же Соң-Көлдү басыңыз.',
    spotIssykKul: 'Ысык-Көл',
    spotAlaArcha: 'Ала-Арча',
    spotSongKul: 'Соң-Көл',
    coordsLabel: 'Координаттар:',
    toursTitle: 'Популярдуу турлар',
    toursSubtitle: 'Жергиликтүү гиддер менен так баадагы текшерилген каттамдар.',
    carsTitle: 'Унаа ижарасы',
    carsSubtitle: 'Көлдөргө жана ашууларга саякаттоо үчүн жол тандабастар.',
    bookBtn: 'Брондоо',
    bookingsLabel: 'Брон:',
    bookingModalTitle: 'Брондоону тариздөө',
    fieldName: 'Аты-жөнүңүз',
    fieldEmail: 'Электрондук почта',
    fieldGuests: 'Коноктордун саны',
    fieldDays: 'Күндөрдүн саны',
    bookingTotal: 'Жалпы:',
    confirmBooking: 'Бронду ырастоо',
    igCaption: 'Каттамдарды жана брондорду сактоо үчүн кириңиз',
    sendPasswordBtn: 'Сырсөздү жөнөтүү',
    sendCodeBtn: 'Код жөнөтүү',
    verifyCodeBtn: 'Код менен кирүү',
    switchToCode: '6 орундуу код менен кирүү',
    switchToPassword: 'Сырсөз менен кирүү',
    orDivider: 'ЖЕ',
    googleAuthBtn: 'Google аркылуу кирүү',
  },
  en: {
    navTours: 'Tours',
    navCars: 'Cars',
    navMap: 'Map',
    loginBtn: 'Log In',
    heroEyebrow: 'Tian Shan • Pamir-Alay • Nomad Spirit',
    heroTitle: 'Explore mountain Kyrgyzstan at your own pace',
    heroSubtitle: 'Curated alpine lake expeditions and capable 4x4 vehicles with instant booking.',
    exploreTours: 'Explore Tours',
    exploreCars: 'Browse Cars',
    statBookings: 'Total Bookings',
    statAltitude: 'Song-Kul Elevation',
    statFleet: '4x4 Mountain Fleet',
    mapSectionTitle: 'Key Destinations Map',
    mapSectionSubtitle: 'Click Issyk-Kul, Ala-Archa, or Song-Kul to switch coordinates and description.',
    spotIssykKul: 'Issyk-Kul',
    spotAlaArcha: 'Ala-Archa',
    spotSongKul: 'Song-Kul',
    coordsLabel: 'Coordinates:',
    toursTitle: 'Popular Tours',
    toursSubtitle: 'Guided routes across Kyrgyzstan with transparent pricing.',
    carsTitle: 'Car Rental',
    carsSubtitle: 'SUVs and AWD wagons built for lakes and mountain passes.',
    bookBtn: 'Book Now',
    bookingsLabel: 'Bookings:',
    bookingModalTitle: 'Complete Booking',
    fieldName: 'Your Name',
    fieldEmail: 'Email Address',
    fieldGuests: 'Number of Guests',
    fieldDays: 'Rental Days',
    bookingTotal: 'Total:',
    confirmBooking: 'Confirm Booking',
    igCaption: 'Sign in to manage your trips and bookings',
    sendPasswordBtn: 'Send Password',
    sendCodeBtn: 'Send Code',
    verifyCodeBtn: 'Sign In with Code',
    switchToCode: 'Sign in with 6-digit code',
    switchToPassword: 'Sign in with password',
    orDivider: 'OR',
    googleAuthBtn: 'Continue with Google',
  },
};

const state = {
  lang: 'ru',
  currency: 'USD',
  rates: { USD: 1, KGS: 87.5, EUR: 0.92, RUB: 96.0 },
  destinations: [],
  items: [],
  activeSpotId: 'issyk-kul',
  selectedBookingItem: null,
  totalBookingsStat: 0,
  user: null,
  token: localStorage.getItem('nomad_kg_token') || null,
  googleClientConfigured: false,
};

let leafletMap = null;
let leafletMarker = null;

function formatPrice(priceUSD) {
  const rate = state.rates[state.currency] || 1;
  const converted = priceUSD * rate;
  const symbol = CURRENCY_SYMBOLS[state.currency] || state.currency;
  if (state.currency === 'KGS' || state.currency === 'RUB') {
    return `${Math.round(converted).toLocaleString('ru-RU')} ${symbol}`;
  }
  return `${symbol}${converted.toFixed(0)}`;
}

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ru[key] || key;
}

function applyTranslations() {
  document.documentElement.lang = state.lang === 'kyr' ? 'ky' : state.lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  const loginBtn = document.getElementById('loginBtn');
  if (state.user) {
    loginBtn.textContent = state.user.name || state.user.email;
  } else {
    loginBtn.textContent = t('loginBtn');
  }

  renderSpotDetails();
  renderCatalog();
  updateBookingTotal();
}

function initLeafletMap() {
  const container = document.getElementById('leafletMap');
  if (!container || typeof L === 'undefined') return;

  const first = state.destinations[0] || { lat: 42.444, lng: 77.211 };
  leafletMap = L.map('leafletMap', { zoomControl: true }).setView([first.lat, first.lng], 7);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; OpenStreetMap',
  }).addTo(leafletMap);

  leafletMarker = L.circleMarker([first.lat, first.lng], {
    radius: 10,
    color: '#0f766e',
    weight: 3,
    fillColor: '#14b8a6',
    fillOpacity: 0.85,
  }).addTo(leafletMap);
}

function selectSpot(spotId) {
  state.activeSpotId = spotId;
  document.querySelectorAll('.spot-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.spot === spotId);
  });
  renderSpotDetails();

  const spot = state.destinations.find((d) => d.id === spotId);
  if (spot && leafletMap && leafletMarker) {
    leafletMap.setView([spot.lat, spot.lng], 8, { animate: true });
    leafletMarker.setLatLng([spot.lat, spot.lng]);
  }
}

function renderSpotDetails() {
  const spot =
    state.destinations.find((d) => d.id === state.activeSpotId) || state.destinations[0];
  if (!spot) return;

  document.getElementById('spotTitle').textContent = spot.title[state.lang] || spot.title.ru;
  document.getElementById('spotCoords').textContent = spot.coordsText;
  document.getElementById('spotAltitude').textContent = spot.altitude;
  document.getElementById('spotDescription').textContent =
    spot.description[state.lang] || spot.description.ru;
}

function renderCatalog() {
  const toursGrid = document.getElementById('toursGrid');
  const carsGrid = document.getElementById('carsGrid');
  toursGrid.innerHTML = '';
  carsGrid.innerHTML = '';

  state.items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'item-card';

    card.innerHTML = `
      <div>
        <div class="item-top">
          <span class="item-badge">${item.badge[state.lang] || item.badge.ru}</span>
          <span class="bookings-counter">${t('bookingsLabel')} <strong data-count-for="${item.id}">${item.bookingsCount}</strong></span>
        </div>
        <h3>${item.title[state.lang] || item.title.ru}</h3>
        <p class="item-meta">${item.meta[state.lang] || item.meta.ru}</p>
      </div>
      <div class="item-footer">
        <span class="item-price">${formatPrice(item.priceUSD)}</span>
        <button type="button" class="btn btn-primary" data-book-id="${item.id}">${t('bookBtn')}</button>
      </div>
    `;

    if (item.category === 'tour') {
      toursGrid.appendChild(card);
    } else {
      carsGrid.appendChild(card);
    }
  });

  document.querySelectorAll('[data-book-id]').forEach((btn) => {
    btn.addEventListener('click', () => openBookingModal(btn.dataset.bookId));
  });
}

function openBookingModal(itemId) {
  const item = state.items.find((entry) => entry.id === itemId);
  if (!item) return;

  state.selectedBookingItem = item;
  const modal = document.getElementById('bookingModal');
  const titleEl = document.getElementById('bookingItemSummary');
  const qtyLabel = document.getElementById('bookingQtyLabel');
  const feedback = document.getElementById('bookingFeedback');

  titleEl.textContent = `${item.title[state.lang] || item.title.ru} — ${formatPrice(item.priceUSD)}`;
  qtyLabel.textContent = item.category === 'car' ? t('fieldDays') : t('fieldGuests');
  feedback.classList.add('hidden');

  if (state.user) {
    document.getElementById('bookingEmail').value = state.user.email;
    if (state.user.name) {
      document.getElementById('bookingName').value = state.user.name;
    }
  }

  updateBookingTotal();
  modal.classList.remove('hidden');
}

function updateBookingTotal() {
  if (!state.selectedBookingItem) return;
  const qty = Math.max(1, Number(document.getElementById('bookingQty').value) || 1);
  document.getElementById('bookingTotalPrice').textContent = formatPrice(
    state.selectedBookingItem.priceUSD * qty
  );
}

function showFeedback(el, message, type) {
  el.textContent = message;
  el.className = `feedback-msg ${type}`;
  el.classList.remove('hidden');
}

function setAuthSession(data) {
  state.token = data.token;
  state.user = data.user;
  localStorage.setItem('nomad_kg_token', data.token);
  applyTranslations();
}

async function loadInitialData() {
  const [healthRes, catalogRes] = await Promise.all([
    fetch('/api/health'),
    fetch('/api/catalog'),
  ]);

  if (healthRes.ok) {
    const health = await healthRes.json();
    state.googleClientConfigured = Boolean(health.googleClientConfigured);
  }

  if (catalogRes.ok) {
    const catalogData = await catalogRes.json();
    state.destinations = catalogData.destinations || [];
    state.items = catalogData.items || [];
    state.rates = catalogData.rates || state.rates;
    state.totalBookingsStat = catalogData.bookingsCountTotal || 0;
    document.getElementById('totalBookingsStat').textContent = state.totalBookingsStat;
  }

  if (state.token) {
    const meRes = await fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${state.token}` },
    });
    if (meRes.ok) {
      const meData = await meRes.json();
      if (meData.authenticated) {
        state.user = meData.user;
      }
    } else {
      localStorage.removeItem('nomad_kg_token');
      state.token = null;
    }
  }

  initLeafletMap();
  applyTranslations();
  setupGoogleIdentityButton();
}

function setupGoogleIdentityButton() {
  const customBtn = document.getElementById('googleAuthBtn');
  const gsiContainer = document.getElementById('googleGsiContainer');

  if (state.googleClientConfigured && window.google?.accounts?.id) {
    customBtn.classList.add('hidden');
    gsiContainer.classList.remove('hidden');
    window.google.accounts.id.initialize({
      client_id: '',
      callback: async (response) => {
        const res = await fetch('/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ credential: response.credential }),
        });
        const data = await res.json();
        const feedback = document.getElementById('authFeedback');
        if (!res.ok) {
          showFeedback(feedback, data.error || 'Ошибка входа через Google', 'error');
          return;
        }
        setAuthSession(data);
        showFeedback(feedback, `Вход выполнен: ${data.user.email}`, 'success');
        setTimeout(() => document.getElementById('authModal').classList.add('hidden'), 600);
      },
    });
    window.google.accounts.id.renderButton(gsiContainer, {
      theme: 'outline',
      size: 'large',
      width: 300,
    });
  } else {
    gsiContainer.classList.add('hidden');
    customBtn.classList.remove('hidden');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadInitialData();

  document.getElementById('langSelect').addEventListener('change', (e) => {
    state.lang = e.target.value;
    applyTranslations();
  });

  document.getElementById('currencySelect').addEventListener('change', (e) => {
    state.currency = e.target.value;
    applyTranslations();
  });

  document.querySelectorAll('.spot-tab').forEach((tab) => {
    tab.addEventListener('click', () => selectSpot(tab.dataset.spot));
  });

  document.getElementById('closeBookingModal').addEventListener('click', () => {
    document.getElementById('bookingModal').classList.add('hidden');
  });

  document.getElementById('bookingQty').addEventListener('input', updateBookingTotal);

  document.getElementById('bookingForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const feedback = document.getElementById('bookingFeedback');
    if (!state.selectedBookingItem) return;

    const payload = {
      itemId: state.selectedBookingItem.id,
      customerName: document.getElementById('bookingName').value.trim(),
      customerEmail: document.getElementById('bookingEmail').value.trim(),
      guestsOrDays: Number(document.getElementById('bookingQty').value) || 1,
    };

    const headers = { 'Content-Type': 'application/json' };
    if (state.token) {
      headers.Authorization = `Bearer ${state.token}`;
    }

    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (!res.ok) {
      showFeedback(feedback, data.error || 'Не удалось оформить бронь', 'error');
      return;
    }

    state.selectedBookingItem.bookingsCount = data.updatedBookingsCount;
    state.totalBookingsStat += 1;
    document.getElementById('totalBookingsStat').textContent = state.totalBookingsStat;
    renderCatalog();

    showFeedback(
      feedback,
      `Бронь #${data.booking.id} оформлена (${formatPrice(data.booking.totalUSD)}).`,
      'success'
    );
  });

  const authModal = document.getElementById('authModal');
  const authFeedback = document.getElementById('authFeedback');

  document.getElementById('loginBtn').addEventListener('click', () => {
    authFeedback.classList.add('hidden');
    authModal.classList.remove('hidden');
  });

  document.getElementById('closeAuthModal').addEventListener('click', () => {
    authModal.classList.add('hidden');
  });

  document.getElementById('switchToCodeBtn').addEventListener('click', () => {
    document.getElementById('passwordModeBox').classList.add('hidden');
    document.getElementById('codeModeBox').classList.remove('hidden');
    document.getElementById('switchToCodeBtn').classList.add('hidden');
    document.getElementById('switchToPasswordBtn').classList.remove('hidden');
    authFeedback.classList.add('hidden');
  });

  document.getElementById('switchToPasswordBtn').addEventListener('click', () => {
    document.getElementById('codeModeBox').classList.add('hidden');
    document.getElementById('passwordModeBox').classList.remove('hidden');
    document.getElementById('switchToPasswordBtn').classList.add('hidden');
    document.getElementById('switchToCodeBtn').classList.remove('hidden');
    authFeedback.classList.add('hidden');
  });

  document.getElementById('sendPasswordBtn').addEventListener('click', async () => {
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;

    const res = await fetch('/api/auth/password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (!res.ok) {
      showFeedback(authFeedback, data.error || 'Ошибка входа по паролю', 'error');
      return;
    }

    setAuthSession(data);
    showFeedback(authFeedback, `Вы вошли как ${data.user.email}`, 'success');
    setTimeout(() => authModal.classList.add('hidden'), 600);
  });

  document.getElementById('sendCodeBtn').addEventListener('click', async () => {
    const email = document.getElementById('authEmail').value.trim();
    const res = await fetch('/api/auth/send-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();

    if (!res.ok) {
      showFeedback(authFeedback, data.error || 'Не удалось отправить код', 'error');
      return;
    }

    document.getElementById('codeVerifyRow').classList.remove('hidden');
    showFeedback(authFeedback, `6-значный код подтверждения отправлен на ${email}`, 'success');
  });

  document.getElementById('verifyCodeBtn').addEventListener('click', async () => {
    const email = document.getElementById('authEmail').value.trim();
    const code = document.getElementById('authCodeInput').value.trim();

    const res = await fetch('/api/auth/verify-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, code }),
    });
    const data = await res.json();

    if (!res.ok) {
      showFeedback(authFeedback, data.error || 'Неверный код', 'error');
      return;
    }

    setAuthSession(data);
    showFeedback(authFeedback, `Вход выполнен: ${data.user.email}`, 'success');
    setTimeout(() => authModal.classList.add('hidden'), 600);
  });

  const googleChooser = document.getElementById('googleAccountChooser');
  document.getElementById('googleAuthBtn').addEventListener('click', () => {
    googleChooser.classList.remove('hidden');
  });

  document.getElementById('closeGoogleChooser').addEventListener('click', () => {
    googleChooser.classList.add('hidden');
  });

  document.querySelectorAll('.google-account-item').forEach((itemBtn) => {
    itemBtn.addEventListener('click', async () => {
      const demoAccount = {
        email: itemBtn.dataset.gEmail,
        name: itemBtn.dataset.gName,
      };
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ demoAccount }),
      });
      const data = await res.json();
      googleChooser.classList.add('hidden');

      if (!res.ok) {
        showFeedback(authFeedback, data.error || 'Ошибка входа через Google', 'error');
        return;
      }

      setAuthSession(data);
      showFeedback(authFeedback, `Вход через Google выполнен: ${data.user.email}`, 'success');
      setTimeout(() => authModal.classList.add('hidden'), 600);
    });
  });
});
