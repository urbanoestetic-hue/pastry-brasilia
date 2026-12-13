/* ==========================================================================
   Pastry • Confeitaria & Café (@pastrybrasilia) — App Logic
   ========================================================================== */

const CONFIG = {
  INSTAGRAM_URL: "https://www.instagram.com/pastrybrasilia/",
  PHONE_DISPLAY: "(61) 3209-5233",
  PHONE_HREF: "tel:+556132095233",
  // Para direcionar diretamente para o WhatsApp da loja, preencha com DDI+DDD+Número (ex.: "5561999999999")
  WHATSAPP_NUMBER: "",
  STORE_ADDRESS: "CLSW 301, Bloco C, Loja 74 — Setor Sudoeste, Brasília-DF"
};

const MENU_ITEMS = [
  {
    id: "brownie-belga-calda",
    cat: "brownies",
    catLabel: "Brownies",
    title: "Brownie Belga c/ Calda Quente",
    badge: "Mais Pedido",
    avail: "Fornada diária",
    img: "assets/img/brownie-calda.jpg",
    desc: "Massa densa e úmida de chocolate meio amargo assada no dia, finalizada com calda quente e raspas de chocolate."
  },
  {
    id: "brownie-kinder-bueno",
    cat: "brownies",
    catLabel: "Brownies",
    title: "Brownie Especial Kinder Bueno",
    badge: "Edição Dezembro",
    seasonal: true,
    avail: "Fornada diária",
    img: "assets/img/brownie-kinder.jpg",
    desc: "Nossa receita clássica coberta com creme aerado de avelã, toque de cacau polvilhado e pedaço generoso de Kinder Bueno."
  },
  {
    id: "brownie-doce-leite",
    cat: "brownies",
    catLabel: "Brownies",
    title: "Brownie Doce de Leite & Castanhas",
    badge: "Clássico da Casa",
    avail: "Fornada diária",
    img: "assets/img/brownie-doce-leite.jpg",
    desc: "Cobertura cremosa de doce de leite cozido lentamente com crocante de castanhas nobres tostadas."
  },
  {
    id: "brownie-ganache-intensa",
    cat: "brownies",
    catLabel: "Brownies",
    title: "Brownie Ganache Meio Amarga",
    badge: "Elogiado no Google",
    avail: "Fornada diária",
    img: "assets/img/brownie-ganache.jpg",
    desc: "Equilíbrio preciso entre cacau intenso e doçura na medida, servido com banho brilhante de ganache cremosa."
  },
  {
    id: "cheesecake-frutas-vermelhas",
    cat: "bolos",
    catLabel: "Bolos & Tortas",
    title: "Cheesecake de Frutas Vermelhas",
    badge: "Assinatura",
    avail: "Vitrine & encomenda",
    img: "assets/img/cheesecake-frutas.jpg",
    desc: "Base amanteigada crocante, creme leve de baunilha e frutas vermelhas com calda artesanal servida à mesa."
  },
  {
    id: "torta-marmorizada",
    cat: "bolos",
    catLabel: "Bolos & Tortas",
    title: "Torta Marmorizada & Chocolate",
    badge: "Técnica Francesa",
    avail: "Vitrine & encomenda",
    img: "assets/img/torta-marmorizada.jpg",
    desc: "Fatia alta com creme estruturado e glaçagem espelhada marmorizada de dois chocolates."
  },
  {
    id: "bolo-cinco-camadas",
    cat: "bolos",
    catLabel: "Bolos & Tortas",
    title: "Bolo 5 Camadas de Cacau",
    badge: "Chocolatudo",
    avail: "Vitrine & encomenda",
    img: "assets/img/bolo-camadas-choc.jpg",
    desc: "Camadas finas e úmidas intercaladas com brigadeiro cremoso de chocolate belga e finalização acetinada."
  },
  {
    id: "torta-chocolate-calda",
    cat: "bolos",
    catLabel: "Bolos & Tortas",
    title: "Torta Trufada c/ Leiteira de Calda",
    badge: "Favorita da Tarde",
    avail: "Na vitrine hoje",
    img: "assets/img/torta-chocolate-calda.jpg",
    desc: "Textura macia com recheio suave de creme e calda quente de chocolate servida à parte."
  },
  {
    id: "torta-maca-caramelizada",
    cat: "bolos",
    catLabel: "Bolos & Tortas",
    title: "Tartelete de Maçã Caramelizada",
    badge: "Clássico Francês",
    avail: "Fornada diária",
    img: "assets/img/torta-maca.jpg",
    desc: "Massa sablée dourada recheada com maçãs cozidas em caramelo amanteigado e notas sutis de especiarias."
  },
  {
    id: "cookie-recheado-molten",
    cat: "cookies",
    catLabel: "Cookies & Doces",
    title: "Cookie Artesanal Super Recheado",
    badge: "Saindo do Forno",
    avail: "Fornada diária",
    img: "assets/img/cookie-recheado.jpg",
    desc: "Bordas douradas e crocantes escondendo centro derretido de chocolate ao leite e caramelo macio."
  },
  {
    id: "waffle-chocolate-coco",
    cat: "cookies",
    catLabel: "Cookies & Doces",
    title: "Waffle c/ Chocolate & Coco Fresco",
    badge: "Café da Tarde",
    avail: "Feito na hora",
    img: "assets/img/waffle-chocolate.jpg",
    desc: "Waffle dourado e leve por dentro, coberto com fios de chocolate belga e flocos de coco fresco."
  },
  {
    id: "croque-monsieur-bistro",
    cat: "salgados",
    catLabel: "Salgados",
    title: "Croque Monsieur Clássico",
    badge: "Clássico Francês",
    avail: "Feito na hora",
    img: "assets/img/croque-monsieur.jpg",
    desc: "Sanduíche francês tradicional gratinado com molho béchamel aveludado e queijo derretido, acompanhado de folhas frescas e tomate-cereja."
  },
  {
    id: "quiche-salada-casa",
    cat: "salgados",
    catLabel: "Salgados",
    title: "Quiche Gratinada & Salada Fresca",
    badge: "Almoço Leve",
    avail: "Feito na hora",
    img: "assets/img/quiche-salada.jpg",
    desc: "Massa quebradiça amanteigada com recheio cremoso de queijos gratinados, servida com mix de folhas."
  },
  {
    id: "chocolate-quente-parisiense",
    cat: "bebidas",
    catLabel: "Cafés & Bebidas",
    title: "Chocolate Quente Cremoso",
    badge: "Elogiado no Google",
    avail: "Feito na hora",
    img: "assets/img/chocolate-quente.jpg",
    desc: "Preparado com chocolate de verdade para aquecer a tarde na varanda — encorpado, brilhante e reconfortante."
  },
  {
    id: "espresso-laranja-varanda",
    cat: "bebidas",
    catLabel: "Cafés & Bebidas",
    title: "Espresso Citrus & Café Coado",
    badge: "Grãos Especiais",
    avail: "Feito na hora",
    img: "assets/img/espresso-laranja.jpg",
    desc: "Extrações em grãos selecionados e versões refrescantes com suco de laranja natural para os dias ensolarados de Brasília."
  },
  {
    id: "trio-milkshakes-frappes",
    cat: "bebidas",
    catLabel: "Cafés & Bebidas",
    title: "Frappés & Milkshakes da Casa",
    badge: "Gelados",
    avail: "Feito na hora",
    img: "assets/img/milkshakes-trio.jpg",
    desc: "Sabores cremosos de chocolate belga, doce de leite e frutas vermelhas com chantilly artesanal."
  }
];

const GALLERY_ITEMS = [
  { img: "assets/img/brownie-calda.jpg", cat: "brownies", cap: "Brownie belga com calda quente e raspas" },
  { img: "assets/img/bolo-athos-bulcao.jpg", cat: "bolos", cap: "Bolo Athos Bulcão — pintura à mão inspirada em Brasília" },
  { img: "assets/img/cheesecake-frutas.jpg", cat: "tortas", cap: "Cheesecake de frutas vermelhas com coulis" },
  { img: "assets/img/croque-monsieur.jpg", cat: "cafe", cap: "Croque Monsieur gratinado na hora com salada fresca" },
  { img: "assets/img/brownie-kinder.jpg", cat: "brownies", cap: "Brownie especial de dezembro com Kinder Bueno" },
  { img: "assets/img/bolo-floral.jpg", cat: "bolos", cap: "Bolo Floral Vintage em buttercream" },
  { img: "assets/img/chocolate-quente.jpg", cat: "cafe", cap: "Chocolate quente cremoso na varanda" },
  { img: "assets/img/cookie-recheado.jpg", cat: "tortas", cap: "Cookie recheado saindo quente do forno" },
  { img: "assets/img/brownie-doce-leite.jpg", cat: "brownies", cap: "Brownies de doce de leite e castanhas tostadas" },
  { img: "assets/img/bolo-espiral-rosa.jpg", cat: "bolos", cap: "Bolo Espiral Rosé com acabamento escultural" },
  { img: "assets/img/torta-marmorizada.jpg", cat: "tortas", cap: "Torta marmorizada com glaçagem brilhante" },
  { img: "assets/img/espresso-laranja.jpg", cat: "cafe", cap: "Espresso citrus gelado ao sol do Sudoeste" },
  { img: "assets/img/brownie-ganache.jpg", cat: "brownies", cap: "Banho de ganache meio amarga sobre brownie" },
  { img: "assets/img/bolo-camadas-choc.jpg", cat: "bolos", cap: "Bolo 5 camadas de chocolate belga" },
  { img: "assets/img/torta-maca.jpg", cat: "tortas", cap: "Tartelete artesanal de maçã caramelizada" },
  { img: "assets/img/quiche-salada.jpg", cat: "cafe", cap: "Quiche gratinada acompanhada de salada e suco" },
  { img: "assets/img/torta-chocolate-calda.jpg", cat: "tortas", cap: "Fatia trufada servida com calda quente" },
  { img: "assets/img/waffle-chocolate.jpg", cat: "tortas", cap: "Waffle dourado com chocolate e coco fresco" },
  { img: "assets/img/milkshakes-trio.jpg", cat: "cafe", cap: "Trio de milkshakes e frappés artesanais" },
  { img: "assets/img/torta-choc-sofa.jpg", cat: "tortas", cap: "Torta intensa no salão em capitonê da Pastry" }
];

const STORIES = [
  {
    title: "Vitrine do Dia",
    img: "assets/img/brownie-calda.jpg",
    cap: "Fornada do dia saindo quentinha na CLSW 301: brownies úmidos, casquinha crocante e calda de chocolate belga.",
    ctaText: "Explorar a Vitrine →",
    ctaHref: "#vitrine"
  },
  {
    title: "Bolos Arte",
    img: "assets/img/bolo-athos-bulcao.jpg",
    cap: "“Um pedido especial e o bolo se torna uma tela.” Pintura manual inspirada nos painéis icônicos de Brasília.",
    ctaText: "Montar Meu Bolo →",
    ctaHref: "#encomendas"
  },
  {
    title: "Tutô de Corte",
    img: "assets/img/bolo-camadas-choc.jpg",
    cap: "Aprenda o método em tiras paralelas da Chef Fernanda para servir até 2× mais fatias perfeitas sem desmanchar.",
    ctaText: "Ver Guia de Corte →",
    ctaHref: "#tuto"
  },
  {
    title: "Feedbacks Reais",
    img: "assets/img/chocolate-quente.jpg",
    cap: "Nota 4,5★ no Google com 267+ avaliações: clima parisiense, playlist envolvente, carta de chás e o melhor brownie do DF.",
    ctaText: "Ler Avaliações →",
    ctaHref: "#avaliacoes"
  }
];

const BAG_KEY = "pastry_bag_v1";
let bag = loadBag();
let deliveryMode = "Retirar na CLSW 301 (Sudoeste)";

function loadBag() {
  try {
    const raw = localStorage.getItem(BAG_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveBag() {
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(bag));
  } catch {
    // Ignore storage quota errors
  }
}

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* --------------------------------------------------------------------------
   1. Preloader & Brasília Open/Closed Status
   -------------------------------------------------------------------------- */
function dismissPreloader() {
  const pre = $("#preloader");
  if (pre) pre.classList.add("done");
}
window.addEventListener("load", () => setTimeout(dismissPreloader, 550));
setTimeout(dismissPreloader, 1200);

function updateBrasiliaStatus() {
  const statusEl = $("#openStatus");
  const textEl = $("#openStatusText");
  if (!statusEl || !textEl) return;

  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo",
      weekday: "short",
      hour: "numeric",
      hour12: false
    }).formatToParts(new Date());
    const weekday = parts.find((p) => p.type === "weekday")?.value || "";
    const hour = Number(parts.find((p) => p.type === "hour")?.value || 0);
    const openDays = ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const isOpen = openDays.includes(weekday) && hour >= 11 && hour < 19;

    statusEl.classList.toggle("closed", !isOpen);
    textEl.textContent = isOpen
      ? "Aberto agora · Ter a Dom, 11h às 19h"
      : "Fechado agora · Abrimos Ter a Dom, 11h às 19h";
  } catch {
    textEl.textContent = "Ter a Dom, 11h às 19h";
  }
}
updateBrasiliaStatus();

const yearEl = $("#year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* --------------------------------------------------------------------------
   2. Scroll Progress, Sticky Nav, Mobile Menu & Reveal Animations
   -------------------------------------------------------------------------- */
const nav = $("#nav");
const progress = $("#progress");
const toTop = $("#toTop");

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (progress && maxScroll > 0) {
    progress.style.width = `${Math.min(100, (y / maxScroll) * 100)}%`;
  }
  if (nav) nav.classList.toggle("scrolled", y > 24);
  if (toTop) toTop.classList.toggle("show", y > 520);
}, { passive: true });

if (toTop) {
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

const burger = $("#burger");
const mobileMenu = $("#mobileMenu");
if (burger && mobileMenu) {
  burger.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    mobileMenu.setAttribute("aria-hidden", String(!open));
  });
  $$("a", mobileMenu).forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    });
  });
}

// Scroll Reveal
const revealEls = $$(".reveal");
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealEls.forEach((el) => obs.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// Count-up stats
$$("[data-count]").forEach((el) => {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target)) return;
  const format = (val) => val.toLocaleString("pt-BR");
  let started = false;
  const run = () => {
    if (started) return;
    started = true;
    const start = performance.now();
    const dur = 1100;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = format(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    const o = new IntersectionObserver((ents) => {
      if (ents.some((e) => e.isIntersecting)) {
        run();
        o.disconnect();
      }
    });
    o.observe(el);
  } else {
    el.textContent = format(target);
  }
});

/* --------------------------------------------------------------------------
   3. Toast Helper
   -------------------------------------------------------------------------- */
let toastTimer;
function showToast(msg) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* --------------------------------------------------------------------------
   4. Vitrine do Dia & Sacola Drawer
   -------------------------------------------------------------------------- */
let currentCategory = "todos";
const menuGrid = $("#menuGrid");

function renderMenu() {
  if (!menuGrid) return;
  const filtered = currentCategory === "todos"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.cat === currentCategory);

  menuGrid.innerHTML = filtered.map((item) => {
    const qty = bag[item.id] || 0;
    const badgeClass = item.seasonal ? "mc-badge seasonal" : "mc-badge";
    const actionHtml = qty > 0
      ? `<div class="qty-stepper" aria-label="Quantidade de ${item.title}">
           <button type="button" data-bag-dec="${item.id}" aria-label="Remover uma unidade">&minus;</button>
           <span>${qty}</span>
           <button type="button" data-bag-inc="${item.id}" aria-label="Adicionar uma unidade">+</button>
         </div>`
      : `<button type="button" class="add-btn" data-bag-add="${item.id}">+ Adicionar</button>`;

    return `
      <article class="menu-card">
        <div class="mc-photo" data-lightbox-img="${item.img}" data-lightbox-cap="${item.title}">
          <img src="${item.img}" alt="${item.title}">
          <span class="${badgeClass}">${item.badge}</span>
        </div>
        <div class="mc-body">
          <span class="mc-cat">${item.catLabel}</span>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <div class="mc-foot">
            <span class="mc-avail">${item.avail}</span>
            ${actionHtml}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function updateBagUI() {
  const totalCount = Object.values(bag).reduce((sum, q) => sum + q, 0);
  const countEl = $("#bagCount");
  if (countEl) countEl.textContent = String(totalCount);

  const container = $("#bagItems");
  if (!container) return;

  const entries = Object.entries(bag)
    .map(([id, qty]) => ({ item: MENU_ITEMS.find((m) => m.id === id), qty }))
    .filter((e) => e.item && e.qty > 0);

  if (entries.length === 0) {
    container.innerHTML = `
      <div class="bag-empty">
        <strong>Sua sacola está vazia</strong>
        <p>Adicione brownies, tortas, salgados ou cafés da Vitrine do Dia para montar seu pedido.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = entries.map(({ item, qty }) => `
    <div class="bag-row">
      <img src="${item.img}" alt="${item.title}">
      <div class="bag-row-info">
        <strong>${item.title}</strong>
        <small>${item.catLabel} · ${item.avail}</small>
      </div>
      <div class="bag-row-ctrl">
        <div class="qty-stepper">
          <button type="button" data-bag-dec="${item.id}" aria-label="Diminuir">&minus;</button>
          <span>${qty}</span>
          <button type="button" data-bag-inc="${item.id}" aria-label="Aumentar">+</button>
        </div>
        <button type="button" class="bag-remove" data-bag-del="${item.id}">Remover</button>
      </div>
    </div>
  `).join("");
}

function changeBagQty(id, delta) {
  const item = MENU_ITEMS.find((m) => m.id === id);
  if (!item) return;
  const next = (bag[id] || 0) + delta;
  if (next <= 0) {
    delete bag[id];
  } else {
    bag[id] = next;
    if (delta > 0 && next === 1) {
      showToast(`${item.title} adicionado à sacola`);
    }
  }
  saveBag();
  renderMenu();
  updateBagUI();
}

document.addEventListener("click", (e) => {
  const addId = e.target.closest("[data-bag-add]")?.dataset.bagAdd;
  if (addId) {
    changeBagQty(addId, 1);
    return;
  }
  const incId = e.target.closest("[data-bag-inc]")?.dataset.bagInc;
  if (incId) {
    changeBagQty(incId, 1);
    return;
  }
  const decId = e.target.closest("[data-bag-dec]")?.dataset.bagDec;
  if (decId) {
    changeBagQty(decId, -1);
    return;
  }
  const delId = e.target.closest("[data-bag-del]")?.dataset.bagDel;
  if (delId) {
    delete bag[delId];
    saveBag();
    renderMenu();
    updateBagUI();
  }
});

$$("#menuTabs .tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$("#menuTabs .tab-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    currentCategory = btn.dataset.cat || "todos";
    renderMenu();
  });
});

renderMenu();
updateBagUI();

// Drawer controls
const bagDrawer = $("#bagDrawer");
const bagBackdrop = $("#bagBackdrop");

function setBagOpen(open) {
  if (!bagDrawer || !bagBackdrop) return;
  bagDrawer.classList.toggle("open", open);
  bagBackdrop.classList.toggle("open", open);
  bagDrawer.setAttribute("aria-hidden", String(!open));
  bagBackdrop.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("modal-open", open);
}

$("#bagTrigger")?.addEventListener("click", () => setBagOpen(true));
$("#bagClose")?.addEventListener("click", () => setBagOpen(false));
bagBackdrop?.addEventListener("click", () => setBagOpen(false));

$$(".delivery-opt").forEach((opt) => {
  opt.addEventListener("click", () => {
    $$(".delivery-opt").forEach((o) => o.classList.remove("active"));
    opt.classList.add("active");
    deliveryMode = opt.dataset.mode || deliveryMode;
  });
});

$("#bagSubmit")?.addEventListener("click", () => {
  const entries = Object.entries(bag)
    .map(([id, qty]) => ({ item: MENU_ITEMS.find((m) => m.id === id), qty }))
    .filter((e) => e.item && e.qty > 0);

  if (entries.length === 0) {
    showToast("Adicione pelo menos 1 item na sacola primeiro");
    return;
  }

  const lines = entries.map((e) => `• ${e.qty}x ${e.item.title}`).join("\n");
  const notes = ($("#bagNotes")?.value || "").trim();
  const msg = [
    "Olá, equipe Pastry! Gostaria de verificar disponibilidade e valores para este pedido:",
    "",
    lines,
    "",
    `Recebimento: ${deliveryMode}`,
    notes ? `Observações: ${notes}` : null
  ].filter(Boolean).join("\n");

  setBagOpen(false);
  openHandoffModal(
    "Pedido da Vitrine Pronto!",
    "Confira os itens abaixo e envie pelo WhatsApp ou copie para o Instagram DM (@pastrybrasilia):",
    msg
  );
});

/* --------------------------------------------------------------------------
   5. Interactive Cake Builder (#cakeBuilderForm)
   -------------------------------------------------------------------------- */
const cakeState = {
  size: "P 15cm",
  slices: "18 fatias",
  dough: "Cacau Belga 50%",
  filling: "Frutas Vermelhas & Creme",
  finish: "Floral Vintage"
};

function updateCakeSummary() {
  const pairingMap = {
    "Cacau Belga 50%": "Cacau 50% equilibra intensidade e umidade — combina perfeitamente com frutas vermelhas ou brigadeiro belga.",
    "Baunilha de Fava": "Massa perfumada com baunilha natural: destaca recheios cremosos, frutas frescas e acabamentos espatulados.",
    "Limão Siciliano": "Toque cítrico vibrante que brilha com mousse de limão ou creme de frutas vermelhas.",
    "Red Velvet": "Massa aveludada e macia, clássica para celebrações intimistas e acabamentos em contraste."
  };

  if ($("#sumSize")) $("#sumSize").textContent = cakeState.size;
  if ($("#sumSlices")) $("#sumSlices").textContent = cakeState.slices;
  if ($("#sumDough")) $("#sumDough").textContent = cakeState.dough;
  if ($("#sumFilling")) $("#sumFilling").textContent = cakeState.filling;
  if ($("#sumFinish")) $("#sumFinish").textContent = cakeState.finish;
  if ($("#sumPairing")) $("#sumPairing").textContent = pairingMap[cakeState.dough] || "";

  const notice = cakeState.finish.includes("Pintado") ? "5 a 7 dias úteis" : "Mínimo 72h";
  if ($("#sumNotice")) $("#sumNotice").textContent = notice;

  const dateVal = $("#cakeDate")?.value;
  if ($("#sumDate")) {
    if (dateVal) {
      const [y, m, d] = dateVal.split("-");
      $("#sumDate").textContent = `${d}/${m}/${y}`;
    } else {
      $("#sumDate").textContent = "A definir";
    }
  }
}

$$("#sizeChips .choice-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$("#sizeChips .choice-chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    cakeState.size = btn.dataset.size || cakeState.size;
    cakeState.slices = btn.dataset.slices || cakeState.slices;
    updateCakeSummary();
  });
});

function bindPillGroup(selector, key) {
  $$(selector).forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(selector).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      cakeState[key] = btn.dataset.val || cakeState[key];
      updateCakeSummary();
    });
  });
}
bindPillGroup("#doughChips .pill-opt", "dough");
bindPillGroup("#fillingChips .pill-opt", "filling");
bindPillGroup("#finishChips .pill-opt", "finish");

$("#cakeDate")?.addEventListener("change", updateCakeSummary);

$("#cakeBuilderForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = ($("#cakeName")?.value || "").trim() || "Cliente";
  const dateRaw = $("#cakeDate")?.value || "";
  const formattedDate = dateRaw ? dateRaw.split("-").reverse().join("/") : "A combinar";
  const notes = ($("#cakeNotes")?.value || "").trim();

  const msg = [
    `Olá, equipe Pastry! Me chamo ${name} e gostaria de encomendar um bolo sob medida:`,
    "",
    `• Tamanho: ${cakeState.size} (aprox. ${cakeState.slices})`,
    `• Massa: ${cakeState.dough}`,
    `• Recheio: ${cakeState.filling}`,
    `• Acabamento artístico: ${cakeState.finish}`,
    `• Data desejada: ${formattedDate}`,
    notes ? `• Tema / Observações: ${notes}` : null,
    "",
    "Poderiam confirmar disponibilidade na agenda e orçamento?"
  ].filter(Boolean).join("\n");

  openHandoffModal(
    "Solicitação de Bolo Pronta!",
    "Envie seu projeto de bolo direto para a Chef Fernanda Rodrigues e equipe:",
    msg
  );
});

updateCakeSummary();

/* --------------------------------------------------------------------------
   6. Tutô da Chef · Interactive Cake Slicing SVG (#tuto)
   -------------------------------------------------------------------------- */
function renderTutoDiagram(mode) {
  const linesGroup = $("#tutoLines");
  const yieldNum = $("#tutoYieldNum");
  const yieldText = $("#tutoYieldText");
  const tradBtn = $("#tutoTraditionalBtn");
  const pastryBtn = $("#tutoPastryBtn");
  if (!linesGroup || !yieldNum || !yieldText) return;

  const isPastry = mode === "pastry";
  tradBtn?.classList.toggle("active", !isPastry);
  tradBtn?.setAttribute("aria-selected", String(!isPastry));
  pastryBtn?.classList.toggle("active", isPastry);
  pastryBtn?.setAttribute("aria-selected", String(isPastry));

  const cx = 140;
  const cy = 140;
  const r = 109;
  let svgMarkup = "";

  if (!isPastry) {
    // 12 radial triangle wedges
    const wedges = 12;
    for (let i = 0; i < wedges; i++) {
      const ang = (i * 2 * Math.PI) / wedges;
      const x2 = cx + r * Math.cos(ang);
      const y2 = cy + r * Math.sin(ang);
      svgMarkup += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#9A3F4E" stroke-width="2" stroke-dasharray="5 3" />`;
    }
    svgMarkup += `<circle cx="${cx}" cy="${cy}" r="6" fill="#9A3F4E" />`;
    yieldNum.textContent = "12 fatias";
    yieldText.textContent = "Fatias triangulares grandes tombam com facilidade e reduzem o rendimento em bolos altos recheados.";
  } else {
    // Parallel grid slicing inside circle (x columns + y subdivisions)
    const xs = [68, 104, 140, 176, 212];
    xs.forEach((x) => {
      const dx = Math.abs(x - cx);
      const dy = Math.sqrt(Math.max(0, r * r - dx * dx));
      svgMarkup += `<line x1="${x}" y1="${(cy - dy).toFixed(1)}" x2="${x}" y2="${(cy + dy).toFixed(1)}" stroke="#4D2414" stroke-width="2" />`;
    });
    const ys = [72, 118, 162, 208];
    ys.forEach((y) => {
      const dy = Math.abs(y - cy);
      const dx = Math.sqrt(Math.max(0, r * r - dy * dy));
      svgMarkup += `<line x1="${(cx - dx).toFixed(1)}" y1="${y}" x2="${(cx + dx).toFixed(1)}" y2="${y}" stroke="#B69176" stroke-width="1.8" stroke-dasharray="5 3" />`;
    });
    yieldNum.textContent = "24 fatias";
    yieldText.textContent = "Corte em tiras paralelas e barras altas: até 2× mais fatias íntegras, sem desmoronar recheios cremosos.";
  }

  linesGroup.innerHTML = svgMarkup;
}

$("#tutoTraditionalBtn")?.addEventListener("click", () => renderTutoDiagram("traditional"));
$("#tutoPastryBtn")?.addEventListener("click", () => renderTutoDiagram("pastry"));
renderTutoDiagram("pastry");

/* --------------------------------------------------------------------------
   7. Catálogo de Natal 2026 CTA
   -------------------------------------------------------------------------- */
$("#natalCta")?.addEventListener("click", () => {
  const msg = [
    "Olá, equipe Pastry! Gostaria de receber o Catálogo de Natal 2026 completo (caixas de brownies, tortas e encomendas de fim de ano)."
  ].join("\n");
  openHandoffModal(
    "Catálogo de Natal 2026",
    "Envie a mensagem abaixo para receber o catálogo sazonal e garantir sua reserva de dezembro:",
    msg
  );
});

/* --------------------------------------------------------------------------
   8. Galeria Editorial Filtrável & Lightbox
   -------------------------------------------------------------------------- */
const masonryEl = $("#masonry");
let activeGalleryFilter = "all";

if (masonryEl) {
  masonryEl.innerHTML = GALLERY_ITEMS.map((g, idx) => `
    <figure class="m-item" data-cat="${g.cat}" data-gal-idx="${idx}">
      <img src="${g.img}" alt="${g.cap}">
      <figcaption class="m-cap">${g.cap}</figcaption>
    </figure>
  `).join("");
}

$$("#galleryFilters .filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$("#galleryFilters .filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeGalleryFilter = btn.dataset.filter || "all";
    $$("#masonry .m-item").forEach((item) => {
      const show = activeGalleryFilter === "all" || item.dataset.cat === activeGalleryFilter;
      item.classList.toggle("hide", !show);
    });
  });
});

// Lightbox logic (works for Gallery, Vitrine photos, and Atelier cards)
const lightbox = $("#lightbox");
const lbImg = $("#lbImg");
const lbCap = $("#lbCap");
const lbCounter = $("#lbCounter");
let lbList = [];
let lbIdx = 0;

function showLightbox(list, index) {
  if (!lightbox || !lbImg || !lbCap || list.length === 0) return;
  lbList = list;
  lbIdx = (index + list.length) % list.length;
  const current = list[lbIdx];
  lbImg.src = current.img;
  lbImg.alt = current.cap;
  lbCap.textContent = current.cap;
  if (lbCounter) lbCounter.textContent = `${lbIdx + 1} / ${list.length}`;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.addEventListener("click", (e) => {
  const galItem = e.target.closest("#masonry .m-item");
  if (galItem) {
    const visible = GALLERY_ITEMS.filter((g) => activeGalleryFilter === "all" || g.cat === activeGalleryFilter);
    const clickedSrc = $("img", galItem)?.getAttribute("src");
    const foundIdx = Math.max(0, visible.findIndex((v) => v.img === clickedSrc));
    showLightbox(visible, foundIdx);
    return;
  }

  const singleLb = e.target.closest("[data-lightbox-img]");
  if (singleLb) {
    const img = singleLb.dataset.lightboxImg;
    const cap = singleLb.dataset.lightboxCap || "";
    const allCardEls = $$("[data-lightbox-img]").map((el) => ({
      img: el.dataset.lightboxImg,
      cap: el.dataset.lightboxCap || ""
    }));
    const idx = Math.max(0, allCardEls.findIndex((x) => x.img === img && x.cap === cap));
    showLightbox(allCardEls, idx);
  }
});

$("#lbClose")?.addEventListener("click", closeLightbox);
$("#lbPrev")?.addEventListener("click", () => showLightbox(lbList, lbIdx - 1));
$("#lbNext")?.addEventListener("click", () => showLightbox(lbList, lbIdx + 1));
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

/* --------------------------------------------------------------------------
   9. Story Modal
   -------------------------------------------------------------------------- */
const storyModal = $("#storyModal");
const smBars = $("#smBars");
let storyIdx = 0;

if (smBars) {
  smBars.innerHTML = STORIES.map(() => "<i></i>").join("");
}

function openStory(idx) {
  if (!storyModal) return;
  storyIdx = (idx + STORIES.length) % STORIES.length;
  const s = STORIES[storyIdx];
  $("#smTitle").textContent = s.title;
  $("#smImg").src = s.img;
  $("#smImg").alt = s.title;
  $("#smCap").textContent = s.cap;
  const cta = $("#smCta");
  cta.textContent = s.ctaText;
  cta.setAttribute("href", s.ctaHref);

  $$("#smBars i").forEach((bar, i) => {
    bar.classList.toggle("done", i < storyIdx);
    bar.classList.toggle("on", i === storyIdx);
  });

  storyModal.classList.add("open");
  storyModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeStory() {
  if (!storyModal) return;
  storyModal.classList.remove("open");
  storyModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

$$(".story-pill[data-story]").forEach((pill) => {
  pill.addEventListener("click", () => openStory(Number(pill.dataset.story || 0)));
});
$("#smClose")?.addEventListener("click", closeStory);
$("#smPrev")?.addEventListener("click", () => openStory(storyIdx - 1));
$("#smNext")?.addEventListener("click", () => openStory(storyIdx + 1));
$("#smCta")?.addEventListener("click", closeStory);
storyModal?.addEventListener("click", (e) => {
  if (e.target === storyModal) closeStory();
});

/* --------------------------------------------------------------------------
   10. Testimonials Slider
   -------------------------------------------------------------------------- */
const tTrack = $("#tTrack");
const tDots = $("#tDots");
const slides = $$("#tTrack .t-card");
let slideIdx = 0;

if (tTrack && tDots && slides.length > 0) {
  tDots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Ir para avaliação ${i + 1}"></button>`).join("");
  const dots = $$("button", tDots);

  const goSlide = (idx) => {
    slideIdx = (idx + slides.length) % slides.length;
    tTrack.style.transform = `translateX(-${slideIdx * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === slideIdx));
  };

  dots.forEach((d, i) => d.addEventListener("click", () => goSlide(i)));
  $("#tPrev")?.addEventListener("click", () => goSlide(slideIdx - 1));
  $("#tNext")?.addEventListener("click", () => goSlide(slideIdx + 1));

  // Touch swipe
  let startX = 0;
  tTrack.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });
  tTrack.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45) goSlide(dx < 0 ? slideIdx + 1 : slideIdx - 1);
  }, { passive: true });

  goSlide(0);
}

/* --------------------------------------------------------------------------
   11. Order Handoff Modal & Global Escape/Keyboard Controls
   -------------------------------------------------------------------------- */
const handoffModal = $("#handoffModal");

function openHandoffModal(title, desc, messageText) {
  if (!handoffModal) return;
  $("#handoffTitle").textContent = title;
  $("#handoffDesc").textContent = desc;
  $("#handoffText").value = messageText;

  const waBase = CONFIG.WHATSAPP_NUMBER ? `https://wa.me/${CONFIG.WHATSAPP_NUMBER}` : "https://wa.me/";
  $("#handoffWaBtn").href = `${waBase}?text=${encodeURIComponent(messageText)}`;

  handoffModal.classList.add("open");
  handoffModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeHandoffModal() {
  if (!handoffModal) return;
  handoffModal.classList.remove("open");
  handoffModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

$("#handoffClose")?.addEventListener("click", closeHandoffModal);
handoffModal?.addEventListener("click", (e) => {
  if (e.target === handoffModal) closeHandoffModal();
});

$("#handoffCopyIgBtn")?.addEventListener("click", async () => {
  const txt = $("#handoffText")?.value || "";
  try {
    await navigator.clipboard.writeText(txt);
    showToast("Texto copiado! Abrindo Instagram @pastrybrasilia...");
  } catch {
    $("#handoffText")?.select();
    document.execCommand("copy");
    showToast("Texto copiado! Cole no Direct do @pastrybrasilia.");
  }
  window.open(CONFIG.INSTAGRAM_URL, "_blank", "noopener");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
    closeStory();
    closeHandoffModal();
    setBagOpen(false);
    return;
  }
  if (lightbox?.classList.contains("open")) {
    if (e.key === "ArrowLeft") showLightbox(lbList, lbIdx - 1);
    if (e.key === "ArrowRight") showLightbox(lbList, lbIdx + 1);
  }
  if (storyModal?.classList.contains("open")) {
    if (e.key === "ArrowLeft") openStory(storyIdx - 1);
    if (e.key === "ArrowRight") openStory(storyIdx + 1);
  }
});
