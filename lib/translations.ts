export type Lang = "es" | "en";

export const translations = {
  es: {
    nav: { badge: "En desarrollo" },
    hero: {
      titleLine1: "Tus ahorros, metas y gastos —",
      titleLine2: "bajo control real.",
      lead: "Gestor de finanzas personales para registrar ahorros, seguir tu patrimonio neto, controlar gastos fijos y hormiga, y consultar tasas de cambio en tiempo real.",
      pills: ["🧭 Plan de Gastos", "🎯 Metas de Ahorro", "💳 Deudas y Préstamos", "🏪 Compara comercios", "💸 Auto-Préstamos", "📈 Inversiones", "💱 Tasas en Vivo"],
      langPill: "🌐 ES / EN",
      downloadBtn: "📲 Descargar la app",
      soon: "ANDROID",
      downloadTitle: "Descarga directa (APK) mientras llega a la Play Store",
      tryWebBtn: "🖥️ Probar en la web",
      storeSmall: "Disponible en",
      storeSoon: "PRÓXIMAMENTE",
      storeTitle: "Pronto estará publicada en Google Play",
      webPageBtn: "🌐 Página Web",
    },
    converter: {
      title: "Prueba el conversor",
      subtitle: "Tasas de ejemplo — la app usa BCV / Binance / Euro en vivo",
      amountLabel: "Monto",
      equalsLabel: "Equivale a",
      swapTitle: "Invertir",
      note: "Tasas de ejemplo: 1 USD ≈ 62.5 VES · 1 EUR ≈ 1.08 USD. No representan el mercado en tiempo real.",
    },
    donut: {
      title: "Tu plan de gastos del mes",
      centerLabel: "sueldo repartido",
      categories: [
        { label: "Hogar", amount: 210, color: "#4fc3f7" },
        { label: "Ahorro", amount: 100, color: "#3ddc97" },
        { label: "Transporte", amount: 90, color: "#ffb547" },
        { label: "Personal", amount: 60, color: "#8b6cff" },
        { label: "Ocio", amount: 40, color: "#ff7eb6" },
      ],
    },
    features: {
      title: "Qué incluye",
      sub: "Pensada para llevar el control diario de tus finanzas sin fricción.",
      items: [
        {
          icon: "🧭",
          title: "Plan de Gastos",
          desc: "Te dice cuánto gastar en hogar, transporte, personal y ocio con tu sueldo real (BCV pasado a Binance), tus fijos y tu meta. Te avisa si a este ritmo algo se te acaba antes de fin de mes.",
        },
        {
          icon: "🦉",
          title: "Buhorro te avisa",
          desc: "Una notificación cuando un grupo llega al 80 % o te pasas, y un Resumen del mes que compara tu plan con lo que gastaste de verdad.",
        },
        {
          icon: "🎯",
          title: "Meta Maestra & Patrimonio",
          desc: "Define un objetivo de ahorro y visualiza tu balance neto consolidado en Bolívares y Dólares, con gráficos de progreso.",
        },
        {
          icon: "🧾",
          title: "Gastos Fijos y Hormiga",
          desc: "Edita cualquier gasto incluso ya pagado, paga fijos por partes ('En proceso'), suma ingresos extras al monto neto y convierte monedas (BCV, Euro, Binance, Banco o manual) en vivo.",
        },
        {
          icon: "💳",
          title: "Préstamos y Deudas (Me deben / Debo)",
          desc: "Anota lo que prestaste y las deudas que debes con acreedor, motivo, monto en USD (Binance, BCV, Banco), Euro o Bs, fecha límite, abonos parciales y recordatorios.",
        },
        {
          icon: "📜",
          title: "Historial Financiero & Modo Recuperación",
          desc: "Consulta en un solo lugar cuánto invertiste, perdiste (incluyendo comisiones P2P), recuperaste, ahorraste y pagaste en deudas o gastos. Si pierdes en una inversión, prioriza recuperar antes de ahorrar.",
        },
        {
          icon: "💸",
          title: "Auto-Préstamos",
          desc: "Toma prestado de tus propios ahorros y sigue las devoluciones sin perder de vista tu liquidez real.",
        },
        {
          icon: "📈",
          title: "Inversiones & ROI",
          desc: "Registra activos y visualiza su rendimiento. Publica tus ganancias con una tarjeta premium que muestra el par, el % y tus precios, ocultando tus montos con ***.",
        },
        {
          icon: "💱",
          title: "Tasas en Tiempo Real",
          desc: "BCV, Euro y Binance P2P con tendencias, historial y un conversor rápido de divisas integrado.",
        },
        {
          icon: "🔒",
          title: "Seguridad & Backups",
          desc: "Bloqueo biométrico o por PIN (hash SHA-256) y respaldo import/export cifrado por contraseña.",
        },
        {
          icon: "🏪",
          title: "Comercios y Precios",
          desc: "Registra tus sucursales con sus productos y precios. Al comprar solo tocas el producto; si el precio cambió lo actualizas y ves cuánto subió en %. Compara sucursales y descubre dónde sale más barato, incluso por kg cuando las bandejas no pesan igual.",
        },
        {
          icon: "🛒",
          title: "Asistente de Compras",
          desc: "Lista del mercado por secciones (carbohidratos, proteínas, salsas, lácteos…). Si se cierra la app no pierdes nada, y puedes reabrir una compra para completarla.",
        },
        {
          icon: "☁️",
          title: "Nube, aunque no haya internet",
          desc: "Guarda en la nube con un toque; sin conexión queda en cola y se sube solo al volver el internet. Te avisa con una notificación cuando tienes avances sin guardar.",
        },
      ],
    },
    footer: {
      credit: "Desarrollado por Airan Bracamonte",
      copyright: "© 2026 Airan Bracamonte. Rialito™ — Todos los derechos reservados.",
      linkedin: "LinkedIn",
      code: "🐙 Ver README en GitHub →",
    },
  },
  en: {
    nav: { badge: "In development" },
    hero: {
      titleLine1: "Your savings, goals, and expenses —",
      titleLine2: "under real control.",
      lead: "Personal finance manager to track savings, follow your net worth, control fixed and small daily expenses, and check real-time exchange rates.",
      pills: ["🧭 Spending Plan", "🎯 Savings Goals", "💳 Debts & Loans", "🏪 Compare stores", "💸 Self-Loans", "📈 Investments", "💱 Live Rates"],
      langPill: "🌐 ES / EN",
      downloadBtn: "📲 Download the app",
      soon: "ANDROID",
      downloadTitle: "Direct download (APK) until it reaches the Play Store",
      tryWebBtn: "🖥️ Try it on the web",
      storeSmall: "Get it on",
      storeSoon: "COMING SOON",
      storeTitle: "Coming soon to Google Play",
      webPageBtn: "🌐 Website",
    },
    converter: {
      title: "Try the converter",
      subtitle: "Sample rates — the app uses live BCV / Binance / Euro rates",
      amountLabel: "Amount",
      equalsLabel: "Equals",
      swapTitle: "Swap",
      note: "Sample rates: 1 USD ≈ 62.5 VES · 1 EUR ≈ 1.08 USD. They do not reflect the real-time market.",
    },
    donut: {
      title: "Your monthly spending plan",
      centerLabel: "salary split",
      categories: [
        { label: "Home", amount: 210, color: "#4fc3f7" },
        { label: "Savings", amount: 100, color: "#3ddc97" },
        { label: "Transport", amount: 90, color: "#ffb547" },
        { label: "Personal", amount: 60, color: "#8b6cff" },
        { label: "Leisure", amount: 40, color: "#ff7eb6" },
      ],
    },
    features: {
      title: "What's included",
      sub: "Designed to help you manage your daily finances without friction.",
      items: [
        {
          icon: "🧭",
          title: "Spending Plan",
          desc: "Tells you how much to spend on home, transport, personal and leisure from your real salary (BCV converted to Binance), fixed costs and savings goal. Warns you if something will run out before month's end.",
        },
        {
          icon: "🦉",
          title: "Buhorro has your back",
          desc: "A notification when a group hits 80% or goes over, plus a monthly recap comparing your plan with what you actually spent.",
        },
        {
          icon: "🎯",
          title: "Master Goal & Net Worth",
          desc: "Set a savings goal and view your consolidated net balance in Bolívares and Dollars, with progress charts.",
        },
        {
          icon: "🧾",
          title: "Fixed & Small Daily Expenses",
          desc: "Edit any expense even after it's paid, pay fixed bills in parts ('In progress'), add extra income to your net total, and convert currencies (BCV, Euro, Binance, Bank, or manual) live.",
        },
        {
          icon: "💳",
          title: "Loans & Debts (Owed to me / I owe)",
          desc: "Track money you lent and debts you owe with creditor, reason, amount in USD (Binance, BCV, Bank), Euro or Bs, due date, partial payments, and reminders.",
        },
        {
          icon: "📜",
          title: "Financial History & Recovery Mode",
          desc: "See in one place how much you invested, lost (including P2P fees), recovered, saved, and paid in debts or expenses. After an investment loss, priority shifts to recovering before saving.",
        },
        {
          icon: "💸",
          title: "Self-Loans",
          desc: "Borrow from your own savings and track repayments without losing sight of your real liquidity.",
        },
        {
          icon: "📈",
          title: "Investments & ROI",
          desc: "Record assets and track their returns. Share your gains with a premium card showing the pair, the % and your prices, with your amounts hidden as ***.",
        },
        {
          icon: "💱",
          title: "Real-Time Rates",
          desc: "BCV, Euro, and Binance P2P with trends, history, and a built-in quick currency converter.",
        },
        {
          icon: "🔒",
          title: "Security & Backups",
          desc: "Biometric or PIN lock (SHA-256 hash) and password-encrypted import/export backup.",
        },
        {
          icon: "🏪",
          title: "Stores & Prices",
          desc: "Register your stores with their products and prices. When shopping, just tap the product; if the price changed, update it and see how much it rose in %. Compare stores and find where it's cheapest, even per kg when packs weigh differently.",
        },
        {
          icon: "🛒",
          title: "Shopping Assistant",
          desc: "Grocery list by section (carbs, proteins, sauces, dairy…). If the app closes you lose nothing, and you can reopen a purchase to finish it.",
        },
        {
          icon: "☁️",
          title: "Cloud, even offline",
          desc: "Save to the cloud with one tap; offline it's queued and uploads by itself when you're back online. A notification reminds you when you have unsaved progress.",
        },
      ],
    },
    footer: {
      credit: "Built by Airan Bracamonte",
      copyright: "© 2026 Airan Bracamonte. Rialito™ — All rights reserved.",
      linkedin: "LinkedIn",
      code: "🐙 View README on GitHub →",
    },
  },
} as const;
