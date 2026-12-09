require('dotenv').config();
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const nodemailer = require('nodemailer');
const { OAuth2Client } = require('google-auth-library');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const hasSmtpConfig = Boolean(
  process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
);

const transporter = hasSmtpConfig
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  : null;

const googleClient = process.env.GOOGLE_CLIENT_ID
  ? new OAuth2Client(process.env.GOOGLE_CLIENT_ID)
  : null;

const EXCHANGE_RATES = {
  USD: 1,
  KGS: 87.5,
  EUR: 0.92,
  RUB: 96.0,
};

const destinations = [
  {
    id: 'issyk-kul',
    lat: 42.444,
    lng: 77.211,
    coordsText: '42.4440° N, 77.2110° E',
    altitude: '1 607 м',
    title: {
      ru: 'Иссык-Куль',
      kyr: 'Ысык-Көл',
      en: 'Issyk-Kul',
    },
    description: {
      ru: 'Высокогорное незамерзающее озеро в окружении хребтов Кунгей и Тескей Ала-Тоо: песчаные бухты Чолпон-Аты, ущелье Сказка и тёплые термальные источники.',
      kyr: 'Күнгөй жана Тескей Ала-Тоо тоолорунун курчоосундагы бийик тоолуу тоңбос көл: Чолпон-Атанын кумдуу жээктери, Жомок капчыгайы жана жылуу булактар.',
      en: 'High-altitude non-freezing lake framed by the Kungey and Teskey Ala-Too ranges: Cholpon-Ata bays, Skazka Canyon, and natural hot springs.',
    },
  },
  {
    id: 'ala-archa',
    lat: 42.562,
    lng: 74.482,
    coordsText: '42.5620° N, 74.4820° E',
    altitude: '2 200 м',
    title: {
      ru: 'Ала-Арча',
      kyr: 'Ала-Арча',
      en: 'Ala-Archa',
    },
    description: {
      ru: 'Природный парк в 40 км от Бишкека с ледниками, хвойными лесами и треккинговыми маршрутами к водопаду Ак-Сай и пику Учителя.',
      kyr: 'Бишкектен 40 км алыстыктагы жаратылыш паркы: мөңгүлөр, ийне жалбырактуу токойлор жана Ак-Сай шаркыратмасына, Мугалим чокусуна жөө каттамдар.',
      en: 'Alpine national park 40 km from Bishkek featuring glaciers, spruce forests, and trails toward Ak-Say Waterfall and Teacher Peak.',
    },
  },
  {
    id: 'song-kul',
    lat: 41.839,
    lng: 75.134,
    coordsText: '41.8390° N, 75.1340° E',
    altitude: '3 016 м',
    title: {
      ru: 'Сон-Куль',
      kyr: 'Соң-Көл',
      en: 'Song-Kul',
    },
    description: {
      ru: 'Живописное высокогорное озеро на джайлоо: юрточные лагеря, табуны лошадей, звёздное небо и аутентичный быт кочевников.',
      kyr: 'Жайлоодогу кооз бийик тоолуу көл: боз үй лагерлери, жылкы үйүрлөрү, жылдыздуу асман жана көчмөндөрдүн нукура турмушу.',
      en: 'Scenic high-mountain pasture lake offering yurt camps, grazing horse herds, clear night skies, and traditional nomadic hospitality.',
    },
  },
];

const catalog = [
  {
    id: 'tour-issyk-kul-3d',
    category: 'tour',
    priceUSD: 240,
    bookingsCount: 48,
    badge: { ru: '3 дня', kyr: '3 күн', en: '3 Days' },
    title: {
      ru: 'Северный и Южный берег Иссык-Куля',
      kyr: 'Ысык-Көлдүн түндүк жана түштүк жээги',
      en: 'North & South Issyk-Kul Expedition',
    },
    meta: {
      ru: 'Чолпон-Ата • Каньон Сказка • Барскоон',
      kyr: 'Чолпон-Ата • Жомок каньону • Барскоон',
      en: 'Cholpon-Ata • Skazka Canyon • Barskoon',
    },
  },
  {
    id: 'tour-song-kul-yurt',
    category: 'tour',
    priceUSD: 190,
    bookingsCount: 37,
    badge: { ru: '2 дня', kyr: '2 күн', en: '2 Days' },
    title: {
      ru: 'Ночь в юрте у озера Сон-Куль',
      kyr: 'Соң-Көлдө боз үйдө түнөө',
      en: 'Yurt Camp & Nomads of Song-Kul',
    },
    meta: {
      ru: 'Перевал 33 попугая • Юрточный лагерь • Конная прогулка',
      kyr: '33 тоту куш ашуусу • Боз үй лагери • Ат минүү',
      en: '33 Parrots Pass • Yurt Stay • Horseback Ride',
    },
  },
  {
    id: 'tour-ala-archa-trek',
    category: 'tour',
    priceUSD: 75,
    bookingsCount: 64,
    badge: { ru: '1 день', kyr: '1 күн', en: '1 Day' },
    title: {
      ru: 'Треккинг в ущелье Ала-Арча',
      kyr: 'Ала-Арча капчыгайында жөө жүрүш',
      en: 'Ala-Archa Glacier & Waterfall Trek',
    },
    meta: {
      ru: 'Трансфер из Бишкека • Гид • Водопад Ак-Сай',
      kyr: 'Бишкектен трансфер • Гид • Ак-Сай шаркыратмасы',
      en: 'Bishkek Transfer • Local Guide • Ak-Say Waterfall',
    },
  },
  {
    id: 'car-prado-150',
    category: 'car',
    priceUSD: 110,
    bookingsCount: 52,
    badge: { ru: '4x4 / сутки', kyr: '4x4 / сутка', en: '4x4 / day' },
    title: {
      ru: 'Toyota Land Cruiser Prado 150',
      kyr: 'Toyota Land Cruiser Prado 150',
      en: 'Toyota Land Cruiser Prado 150',
    },
    meta: {
      ru: 'Полный привод • Автомат • Готово к горным перевалам',
      kyr: 'Толук дөңгөлөк • Автомат • Тоо ашууларына даяр',
      en: 'AWD 4x4 • Automatic • Mountain-Ready SUV',
    },
  },
  {
    id: 'car-subaru-outback',
    category: 'car',
    priceUSD: 68,
    bookingsCount: 41,
    badge: { ru: 'AWD / сутки', kyr: 'AWD / сутка', en: 'AWD / day' },
    title: {
      ru: 'Subaru Outback Touring',
      kyr: 'Subaru Outback Touring',
      en: 'Subaru Outback Touring',
    },
    meta: {
      ru: 'Постоянный полный привод • Комфорт для трасс и гравия',
      kyr: 'Туруктуу толук дөңгөлөк • Трасса жана шагыл жолго ыңгайлуу',
      en: 'Symmetrical AWD • Ideal for Highways & Gravel',
    },
  },
  {
    id: 'car-lexus-gx470',
    category: 'car',
    priceUSD: 95,
    bookingsCount: 29,
    badge: { ru: '4x4 / сутки', kyr: '4x4 / сутка', en: '4x4 / day' },
    title: {
      ru: 'Lexus GX 470 Overland',
      kyr: 'Lexus GX 470 Overland',
      en: 'Lexus GX 470 Overland',
    },
    meta: {
      ru: 'Понижающая передача • Багажник на крыше • Для Сон-Куля',
      kyr: 'Төмөнкү передача • Үстүнкү багаж • Соң-Көлгө ылайык',
      en: 'Low-Range 4x4 • Roof Rack • Built for Song-Kul',
    },
  },
];

const users = new Map();
const verificationCodes = new Map();
const sessions = new Map();
const bookings = [];

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, key] = storedHash.split(':');
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function createSession(user) {
  const token = crypto.randomBytes(24).toString('hex');
  sessions.set(token, {
    email: user.email,
    name: user.name,
    provider: user.provider,
  });
  return token;
}

function getSessionUser(req) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) return null;
  return sessions.get(token) || null;
}

async function sendAuthEmail({ to, subject, text, html }) {
  if (!transporter) {
    throw new Error('SMTP не настроен на сервере');
  }
  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    subject,
    text,
    html,
  });
}

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    googleClientConfigured: Boolean(
      process.env.GOOGLE_CLIENT_ID &&
        !process.env.GOOGLE_CLIENT_ID.includes('your_google_client_id')
    ),
    smtpConfigured: hasSmtpConfig,
  });
});

app.get('/api/catalog', (req, res) => {
  res.json({
    destinations,
    items: catalog,
    rates: EXCHANGE_RATES,
    bookingsCountTotal: bookings.length,
  });
});

app.post('/api/bookings', (req, res) => {
  const { itemId, customerName, customerEmail, guestsOrDays = 1 } = req.body || {};
  const item = catalog.find((entry) => entry.id === itemId);

  if (!item) {
    return res.status(404).json({ error: 'Позиция каталога не найдена' });
  }
  if (!customerName || !String(customerName).trim()) {
    return res.status(400).json({ error: 'Укажите ваше имя' });
  }
  const emailTrimmed = String(customerEmail || '').trim().toLowerCase();
  if (!emailTrimmed || !emailTrimmed.includes('@')) {
    return res.status(400).json({ error: 'Укажите корректный email' });
  }

  const qty = Math.max(1, Math.min(30, Number(guestsOrDays) || 1));
  item.bookingsCount += 1;

  const sessionUser = getSessionUser(req);
  const booking = {
    id: `NKG-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    itemId: item.id,
    category: item.category,
    customerName: String(customerName).trim(),
    customerEmail: emailTrimmed,
    userEmail: sessionUser ? sessionUser.email : emailTrimmed,
    quantity: qty,
    totalUSD: item.priceUSD * qty,
    createdAt: new Date().toISOString(),
  };
  bookings.push(booking);

  return res.status(201).json({
    booking,
    updatedBookingsCount: item.bookingsCount,
  });
});

app.post('/api/auth/password', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Введите корректный адрес электронной почты' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Пароль должен содержать минимум 6 символов' });
  }

  let user = users.get(email);
  if (!user) {
    user = {
      id: crypto.randomUUID(),
      email,
      name: email.split('@')[0],
      passwordHash: hashPassword(password),
      provider: 'email-password',
    };
    users.set(email, user);

    try {
      await sendAuthEmail({
        to: email,
        subject: 'Добро пожаловать в Nomad KG',
        text: `Ваш аккаунт Nomad KG создан для адреса ${email}.`,
        html: `<p>Ваш аккаунт <strong>Nomad KG</strong> успешно создан для адреса <b>${email}</b>.</p>`,
      });
    } catch (mailErr) {
      console.error('Welcome email error:', mailErr.message);
    }
  } else if (user.passwordHash) {
    if (!verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({ error: 'Неверный пароль для указанной почты' });
    }
  } else {
    user.passwordHash = hashPassword(password);
  }

  const token = createSession(user);
  return res.json({
    token,
    user: { email: user.email, name: user.name, provider: user.provider },
  });
});

app.post('/api/auth/send-code', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Введите корректный адрес электронной почты' });
  }

  const code = String(crypto.randomInt(100000, 999999));
  verificationCodes.set(email, {
    code,
    expiresAt: Date.now() + 10 * 60 * 1000,
  });

  try {
    await sendAuthEmail({
      to: email,
      subject: 'Код подтверждения для входа в Nomad KG',
      text: `Ваш 6-значный код подтверждения для входа в Nomad KG: ${code}. Код действует 10 минут.`,
      html: `<p>Ваш 6-значный код подтверждения для входа в <strong>Nomad KG</strong>:</p><h2 style="letter-spacing:4px;">${code}</h2><p>Код действует 10 минут.</p>`,
    });

    return res.json({
      sent: true,
      deliveredViaSmtp: true,
    });
  } catch (err) {
    verificationCodes.delete(email);
    console.error('Send code error:', err);
    return res.status(502).json({
      error: 'Не удалось отправить письмо через SMTP. Проверьте настройки почтового сервера.',
    });
  }
});

app.post('/api/auth/verify-code', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const code = String(req.body?.code || '').trim();

  if (!email || !/^\d{6}$/.test(code)) {
    return res.status(400).json({ error: 'Введите корректный 6-значный код' });
  }

  const record = verificationCodes.get(email);
  if (!record || Date.now() > record.expiresAt) {
    verificationCodes.delete(email);
    return res.status(400).json({ error: 'Код истёк или не был запрошен' });
  }

  if (record.code !== code) {
    return res.status(401).json({ error: 'Неверный код подтверждения' });
  }

  verificationCodes.delete(email);

  let user = users.get(email);
  if (!user) {
    user = {
      id: crypto.randomUUID(),
      email,
      name: email.split('@')[0],
      passwordHash: null,
      provider: 'email-code',
    };
    users.set(email, user);
  }

  const token = createSession(user);
  return res.json({
    token,
    user: { email: user.email, name: user.name, provider: user.provider },
  });
});

app.post('/api/auth/google', async (req, res) => {
  const { credential, demoAccount } = req.body || {};

  try {
    let email = '';
    let name = '';

    if (
      credential &&
      googleClient &&
      process.env.GOOGLE_CLIENT_ID &&
      !process.env.GOOGLE_CLIENT_ID.includes('your_google_client_id')
    ) {
      const ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      const payload = ticket.getPayload();
      email = String(payload?.email || '').toLowerCase();
      name = payload?.name || email.split('@')[0];
    } else if (demoAccount?.email) {
      email = String(demoAccount.email).trim().toLowerCase();
      name = String(demoAccount.name || email.split('@')[0]).trim();
    } else {
      return res.status(400).json({ error: 'Не удалось получить данные аккаунта Google' });
    }

    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Аккаунт Google не вернул email' });
    }

    let user = users.get(email);
    if (!user) {
      user = {
        id: crypto.randomUUID(),
        email,
        name,
        passwordHash: null,
        provider: 'google',
      };
      users.set(email, user);
    } else {
      user.name = name || user.name;
      user.provider = 'google';
    }

    const token = createSession(user);
    return res.json({
      token,
      user: { email: user.email, name: user.name, provider: user.provider },
    });
  } catch (err) {
    console.error('Google auth error:', err);
    return res.status(401).json({ error: 'Ошибка проверки токена Google' });
  }
});

app.get('/api/auth/me', (req, res) => {
  const sessionUser = getSessionUser(req);
  if (!sessionUser) {
    return res.status(401).json({ authenticated: false });
  }
  return res.json({ authenticated: true, user: sessionUser });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Nomad KG запущен: http://localhost:${PORT}`);
});
