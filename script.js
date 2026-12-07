/* Crumbella Complete JS (Showcase + Deals + Cart + Checkout) */
(function () {
  var ORDER_WEBHOOK = "https://crumbella.app.n8n.cloud/webhook/crumbella-order";
  var STORAGE_KEY = "crumbella_cart_v1";

  function $(sel) {
    return document.querySelector(sel);
  }

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    });
  }

  function fmtPkr(n) {
    return "PKR " + Number(n || 0).toLocaleString("en-PK");
  }

  // ===== 7 Sweet & 7 Savoury/Spicy Items (With Menu Prices) =====
  var P = [
    {
      n: "Sugar Cookies",
      c: "sweet",
      price: 650,
      unit: "6 pcs",
      img: "cookies.jpg",
      d: "Soft, sweet sugar cookies freshly baked for gifting and sharing (6 pcs — PKR 650).",
      note: "6 Sugar Cookies for PKR 650. Custom batch sizes and final pricing are confirmed after you submit your order."
    },
    {
      n: "Chocolate Dip Sauce",
      c: "sweet",
      price: 180,
      unit: "portion",
      img: "dessert-cups.jpg",
      d: "Rich, velvety chocolate dip sauce made to pair with treats and snacks (PKR 180).",
      note: "Chocolate Dip Sauce at PKR 180. Portion/jar count and final total are confirmed after ordering."
    },
    {
      n: "Cakes",
      c: "sweet",
      price: 2500,
      unit: "mini / custom",
      img: "cake.jpg",
      d: "Celebration cakes made fresh for birthdays and special moments (Mini / Custom Cake from PKR 2,500).",
      note: "Mini / Custom Cake starts at PKR 2,500. Custom flavours, sizes and final pricing are confirmed once placed."
    },
    {
      n: "Donuts",
      c: "sweet",
      price: 800,
      unit: "4 pcs",
      img: "donuts.jpg",
      d: "Soft, freshly glazed donuts made to order (4 Donuts — PKR 800).",
      note: "4 Donuts for PKR 800. Glaze/topping choice and custom counts are confirmed once placed."
    },
    {
      n: "Brownies",
      c: "sweet",
      price: 900,
      unit: "4 pcs",
      img: "brownie.jpg",
      d: "Rich, fudgy chocolate brownies (4 Brownies — PKR 900).",
      note: "4 Brownies for PKR 900. Box size, toppings and final pricing are confirmed once your order comes in."
    },
    {
      n: "Cupcakes",
      c: "sweet",
      price: 1500,
      unit: "6 pcs",
      img: "cupcakes.jpg",
      d: "Soft cupcakes with buttercream swirls and sweet toppings (6 Cupcakes — PKR 1,500).",
      note: "6 Cupcakes for PKR 1,500. Frosting styles and custom counts are confirmed after booking."
    },
    {
      n: "Sweet Rolls",
      c: "sweet",
      price: 850,
      unit: "4 pcs",
      img: "cinnamon.jpg",
      d: "Soft rolls with a sweet glaze (4 Sweet Rolls — PKR 850).",
      note: "4 Sweet Rolls for PKR 850. Glaze details, quantity and final pricing are confirmed after booking."
    },
    {
      n: "BBQ Samosa",
      c: "savoury",
      spicy: true,
      price: 750,
      unit: "6 pcs (12 pcs: PKR 1,500)",
      img: "samosas.jpg",
      d: "Crisp, golden BBQ samosas packed with smoky flavour (6 pcs — PKR 750 | 12 pcs — PKR 1,500).",
      note: "6 BBQ Samosa for PKR 750 or 12 BBQ Samosa for PKR 1,500. Spice level is confirmed after booking."
    },
    {
      n: "Spring Roll",
      c: "savoury",
      spicy: true,
      price: 750,
      unit: "6 pcs (12 pcs: PKR 1,450)",
      img: "spring-rolls.jpg",
      d: "Crispy spring rolls, made fresh and great for sharing (6 pcs — PKR 750 | 12 pcs — PKR 1,450).",
      note: "6 Spring Roll for PKR 750 or 12 Spring Roll for PKR 1,450. Spice preference is confirmed after ordering."
    },
    {
      n: "Wontons",
      c: "savoury",
      spicy: true,
      price: 900,
      unit: "12 pcs",
      img: "wontons.jpg",
      d: "Little savoury wonton parcels, made fresh and full of flavour (12 Wontons — PKR 900).",
      note: "12 Wontons for PKR 900. Batch count and spice preference are confirmed after you place your order."
    },
    {
      n: "Chicken Cheese Balls",
      c: "savoury",
      spicy: true,
      price: 1400,
      unit: "8 pcs",
      img: "cheese-balls.jpg",
      d: "Crunchy golden chicken cheese balls with a soft, cheesy centre (8 pcs — PKR 1,400).",
      note: "8 Chicken Cheese Balls for PKR 1,400. Heat level and custom counts are confirmed once your order comes in."
    },
    {
      n: "Chicken Bread",
      c: "savoury",
      spicy: true,
      price: 1400,
      unit: "1 pc",
      img: "chicken-bread.jpg",
      d: "Soft sesame-topped chicken bread, baked fresh with a savoury filling (1 Chicken Bread — PKR 1,400).",
      note: "1 Chicken Bread for PKR 1,400. Spice level and final pricing are confirmed after you place your order."
    },
    {
      n: "Chicken Kabab",
      c: "savoury",
      spicy: true,
      price: 1100,
      unit: "6 pcs (12 pcs: PKR 2,100)",
      img: "chicken-kabab.jpg",
      d: "Freshly made chicken kababs for snacks, meals and freezing (6 pcs — PKR 1,100 | 12 pcs — PKR 2,100).",
      note: "6 Chicken Kabab for PKR 1,100 or 12 Chicken Kabab for PKR 2,100. Spice level is confirmed after ordering."
    },
    {
      n: "Chili Oil",
      c: "savoury",
      spicy: true,
      price: 650,
      unit: "200gm",
      img: "chili-oil.jpg",
      d: "Aromatic homemade chili oil (200gm) to add bold heat to savoury dishes (PKR 650).",
      note: "Chili Oil (200gm) at PKR 650. Jar count and heat preference are confirmed once your order is placed."
    }
  ];

  // ===== Menu Deals & Sample (From Menu Card 2) =====
  var DEALS = [
    {
      id: "DEAL: 1",
      name: "DEAL: 1",
      price: 4600,
      itemsText: "12 wontons, 6 bbq samosa, 6 spring roll, 6 chicken cheese ball, 4 donuts, 4 brownies"
    },
    {
      id: "DEAL: 2",
      name: "DEAL: 2",
      price: 7200,
      itemsText: "12 wontons, 12 bbq samosa, 6 spring roll, mini/custom cake, 6 cupcakes, 4 sweet rolls"
    },
    {
      id: "DEAL: 3",
      name: "DEAL: 3",
      price: 4250,
      itemsText: "12 wontons, 1 chicken bread, 6 spring roll, 6 chicken cheese ball, chili oil (200gm)"
    },
    {
      id: "DEAL: 4",
      name: "DEAL: 4",
      price: 3550,
      itemsText: "6 chicken kabab, 6 sugar cookies, chili oil (200gm), 1 chicken bread, chocolate dip sauce"
    },
    {
      id: "SAMPLE",
      name: "SAMPLE",
      price: 1650,
      itemsText: "2 wonton, 2 bbq samosa, 2 spring roll, 2 chicken cheese ball, 1 chili oil, 2 sugar cookies"
    }
  ];

  function lookupPrice(name) {
    var low = String(name || "").trim().toLowerCase();
    var prod = P.find(function (x) {
      return x.n.toLowerCase() === low;
    });
    if (prod) return prod.price;
    var deal = DEALS.find(function (d) {
      return d.name.toLowerCase() === low;
    });
    if (deal) return deal.price;
    return 0;
  }

  // ===== Shared Cart Module =====
  var cartItems = [];
  try {
    var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) {
      cartItems = saved.map(function (it) {
        return {
          name: it.name,
          qty: Math.max(1, parseInt(it.qty || 1, 10)),
          price: typeof it.price === "number" ? it.price : lookupPrice(it.name)
        };
      });
    }
  } catch (_) {
    cartItems = [];
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2200);
  }

  function syncBadges() {
    var total = cartItems.reduce(function (s, it) {
      return s + (it.qty || 1);
    }, 0);
    document.querySelectorAll(".cart-count").forEach(function (el) {
      el.textContent = String(total);
      el.setAttribute("data-n", String(total));
    });
  }

  var Cart = {
    items: function () {
      return cartItems;
    },
    save: function () {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
      } catch (_) {}
      syncBadges();
      if (typeof window.__syncOrderUI === "function") window.__syncOrderUI();
    },
    add: function (name, qty, customPrice) {
      var clean = String(name || "").trim();
      var addQty = Math.max(1, parseInt(qty || 1, 10));
      if (!clean) return;
      var unitPrice = typeof customPrice === "number" ? customPrice : lookupPrice(clean);
      var found = cartItems.find(function (x) {
        return x.name.toLowerCase() === clean.toLowerCase();
      });
      if (found) {
        found.qty += addQty;
        if (unitPrice > 0) found.price = unitPrice;
      } else {
        cartItems.push({ name: clean, qty: addQty, price: unitPrice });
      }
      this.save();
      renderCartList();
      showToast(clean + " added to cart");
    },
    setQty: function (idx, qty) {
      if (!cartItems[idx]) return;
      if (qty <= 0) {
        cartItems.splice(idx, 1);
      } else {
        cartItems[idx].qty = qty;
      }
      this.save();
      renderCartList();
    },
    remove: function (idx) {
      if (!cartItems[idx]) return;
      cartItems.splice(idx, 1);
      this.save();
      renderCartList();
    },
    clear: function () {
      cartItems = [];
      this.save();
      renderCartList();
    },
    toast: showToast
  };

  window.Cart = Cart;
  window.CRUMBELLA_PRODUCTS = P;
  window.CRUMBELLA_DEALS = DEALS;

  // ===== Modals =====
  function cm() {
    var m = $("#modal");
    if (m) m.classList.remove("open");
  }

  function closeTy() {
    var tm = $("#thankModal");
    if (tm) tm.classList.remove("open");
  }

  function openTy() {
    var tm = $("#thankModal");
    if (tm) {
      tm.classList.add("open");
      var done = $("#tyDone");
      if (done) done.focus();
    }
  }

  function openProductModal(p, isPh) {
    var box = $(".box");
    var mi = $("#mi");
    var mt = $("#mt");
    var md = $("#md");
    var mn = $("#mn");
    var mw = $("#mw");
    var modal = $("#modal");
    if (!modal) return;

    if (box) box.classList.toggle("noimg", !!isPh);
    if (mi) {
      mi.style.display = isPh ? "none" : "";
      if (!isPh) {
        mi.src = p.img;
        mi.alt = p.n;
      }
    }
    if (mt) mt.textContent = p.n + (p.price ? " — " + fmtPkr(p.price) : "");
    if (md) md.textContent = p.d;
    if (mn) mn.textContent = p.note;
    if (mw) {
      mw.textContent = "Add Item (" + fmtPkr(p.price) + ")";
      mw.onclick = function () {
        Cart.add(p.n, 1, p.price);
        cm();
        var checkoutSec = $("#checkout") || $("#orderPageView");
        if (checkoutSec) checkoutSec.scrollIntoView({ behavior: "smooth", block: "start" });
      };
    }

    modal.classList.add("open");
    var closeBtn = $("#close");
    if (closeBtn) closeBtn.focus();
  }

  // ===== Ultra-Smooth 60fps Showcase Engine =====
  function initShowcase(blockId, catName, autoSpeed) {
    var block = $(blockId);
    if (!block) return null;
    var items = P.filter(function (p) {
      return p.c === catName;
    });
    var n = items.length;
    if (!n) return null;

    var showcase = block.querySelector(".showcase");
    var scTrack = block.querySelector(".sc-track");
    var scDots = block.querySelector(".sc-dots");
    var scCaption = block.querySelector(".sc-caption");
    var scBadge = block.querySelector(".sc-badge");
    var scTitle = block.querySelector(".sc-title");
    var scDesc = block.querySelector(".sc-desc");
    var scDetails = block.querySelector(".sc-details");
    var scOrder = block.querySelector(".sc-order");
    var prevBtn = block.querySelector(".sc-prev");
    var nextBtn = block.querySelector(".sc-next");

    var targetPos = 0;
    var currentPos = 0;
    var lastCenter = -1;
    var cardNodes = [], dotNodes = [];
    var hovering = false, pauseUntil = 0;
    var isDragging = false, dragStartX = 0, dragStartPos = 0, wasDragged = false;

    function getSpread() {
      return innerWidth < 520 ? 135 : innerWidth < 820 ? 185 : 245;
    }

    function nearestOffset(idx, pos) {
      var d = ((idx - pos) % n + n) % n;
      if (d > n / 2) d -= n;
      return d;
    }

    function syncCaption(idx, animate) {
      var p = items[idx];
      var isPh = cardNodes[idx] && cardNodes[idx].dataset.ph === "1";
      function apply() {
        if (scBadge) {
          scBadge.textContent = (p.c === "sweet" ? "Sweet Treat" : "Spicy & Savoury") + " · " + fmtPkr(p.price);
        }
        if (scTitle) scTitle.textContent = p.n;
        if (scDesc) scDesc.textContent = p.d;
        if (scDetails) {
          scDetails.onclick = function () {
            openProductModal(p, isPh);
          };
        }
        if (scOrder) {
          scOrder.textContent = "Add Item · " + fmtPkr(p.price);
          scOrder.onclick = function () {
            Cart.add(p.n, 1, p.price);
          };
        }
      }
      if (animate && scCaption) {
        scCaption.classList.add("switching");
        setTimeout(function () {
          apply();
          scCaption.classList.remove("switching");
        }, 140);
      } else {
        apply();
      }
    }

    function syncDots(idx) {
      dotNodes.forEach(function (dot, i) {
        dot.classList.toggle("active", i === idx);
      });
    }

    function goToIndex(idx, animateCap) {
      var currMod = ((Math.round(targetPos) % n) + n) % n;
      var diff = idx - currMod;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;
      targetPos = Math.round(targetPos) + diff;
      var nextMod = ((idx % n) + n) % n;
      syncDots(nextMod);
      if (nextMod !== lastCenter) {
        lastCenter = nextMod;
        syncCaption(nextMod, animateCap);
      }
    }

    function stepBy(delta) {
      var nextRound = Math.round(targetPos) + delta;
      targetPos = nextRound;
      var mod = ((nextRound % n) + n) % n;
      syncDots(mod);
      if (mod !== lastCenter) {
        lastCenter = mod;
        syncCaption(mod, true);
      }
    }

    items.forEach(function (p, idx) {
      var card = document.createElement("div");
      card.className = "sc-card";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", p.n + " - " + fmtPkr(p.price));

      var im = new Image();
      im.alt = p.n;
      im.loading = "lazy";
      im.draggable = false;
      im.onerror = function () {
        card.dataset.ph = "1";
        card.innerHTML = '<div class="ph"><span class="script">' + esc(p.n) + "</span></div>";
      };
      im.src = p.img;
      card.appendChild(im);

      card.onclick = function () {
        if (wasDragged) {
          wasDragged = false;
          return;
        }
        pauseUntil = Date.now() + 4200;
        var mod = ((Math.round(targetPos) % n) + n) % n;
        if (idx === mod) {
          openProductModal(p, card.dataset.ph === "1");
        } else {
          goToIndex(idx, true);
        }
      };
      card.onkeydown = function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.click();
        }
      };
      scTrack.appendChild(card);
      cardNodes.push(card);

      var dot = document.createElement("button");
      dot.className = "sc-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", "Show " + p.n);
      dot.onclick = function () {
        pauseUntil = Date.now() + 4200;
        goToIndex(idx, true);
      };
      scDots.appendChild(dot);
      dotNodes.push(dot);
    });

    if (prevBtn) {
      prevBtn.onclick = function () {
        pauseUntil = Date.now() + 4200;
        stepBy(-1);
      };
    }
    if (nextBtn) {
      nextBtn.onclick = function () {
        pauseUntil = Date.now() + 4200;
        stepBy(1);
      };
    }

    showcase.addEventListener("pointerdown", function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartPos = targetPos;
      wasDragged = false;
      pauseUntil = Date.now() + 4200;
    });

    showcase.addEventListener("pointermove", function (e) {
      if (!isDragging) return;
      var dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 8) wasDragged = true;
      var spread = getSpread();
      targetPos = dragStartPos - dx / (spread * 1.05);
      var mod = ((Math.round(targetPos) % n) + n) % n;
      syncDots(mod);
      if (mod !== lastCenter) {
        lastCenter = mod;
        syncCaption(mod, true);
      }
    });

    function finishDrag() {
      if (!isDragging) return;
      isDragging = false;
      var snapped = Math.round(targetPos);
      targetPos = snapped;
      var mod = ((snapped % n) + n) % n;
      syncDots(mod);
      if (mod !== lastCenter) {
        lastCenter = mod;
        syncCaption(mod, true);
      }
    }

    showcase.addEventListener("pointerup", finishDrag);
    showcase.addEventListener("pointercancel", finishDrag);
    showcase.addEventListener("mouseleave", function () {
      hovering = false;
      finishDrag();
    });
    showcase.addEventListener("mouseenter", function () {
      hovering = true;
    });

    var tStartX = 0, tStartPos = 0, tActive = false;
    showcase.addEventListener("touchstart", function (e) {
      if (!e.touches[0]) return;
      tActive = true;
      tStartX = e.touches[0].clientX;
      tStartPos = targetPos;
      wasDragged = false;
      pauseUntil = Date.now() + 4200;
    }, { passive: true });

    showcase.addEventListener("touchmove", function (e) {
      if (!tActive || !e.touches[0]) return;
      var dx = e.touches[0].clientX - tStartX;
      if (Math.abs(dx) > 8) wasDragged = true;
      targetPos = tStartPos - dx / (getSpread() * 1.05);
      var mod = ((Math.round(targetPos) % n) + n) % n;
      syncDots(mod);
      if (mod !== lastCenter) {
        lastCenter = mod;
        syncCaption(mod, true);
      }
    }, { passive: true });

    showcase.addEventListener("touchend", function () {
      if (!tActive) return;
      tActive = false;
      targetPos = Math.round(targetPos);
      var mod = ((targetPos % n) + n) % n;
      syncDots(mod);
      if (mod !== lastCenter) {
        lastCenter = mod;
        syncCaption(mod, true);
      }
    }, { passive: true });

    var wheelTimer = null;
    showcase.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4) {
        e.preventDefault();
        pauseUntil = Date.now() + 4200;
        targetPos += e.deltaX / (getSpread() * 1.35);
        var mod = ((Math.round(targetPos) % n) + n) % n;
        syncDots(mod);
        if (mod !== lastCenter) {
          lastCenter = mod;
          syncCaption(mod, true);
        }
        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(function () {
          targetPos = Math.round(targetPos);
        }, 110);
      }
    }, { passive: false });

    var lastTime = performance.now();
    var autoAccumulator = 0;

    function renderFrame(now) {
      var dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      var reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
      var modalOpen = $("#modal") && $("#modal").classList.contains("open");

      if (!reduced && !isDragging && !hovering && !modalOpen && now > pauseUntil) {
        autoAccumulator += dt * (autoSpeed || 0.36);
        if (autoAccumulator >= 1) {
          var whole = Math.floor(autoAccumulator);
          autoAccumulator -= whole;
          targetPos += whole;
          var mod = ((Math.round(targetPos) % n) + n) % n;
          syncDots(mod);
          if (mod !== lastCenter) {
            lastCenter = mod;
            syncCaption(mod, true);
          }
        }
      } else {
        autoAccumulator = 0;
      }

      var ease = reduced ? 1 : 1 - Math.exp(-10.5 * dt);
      currentPos += (targetPos - currentPos) * ease;

      var spread = getSpread();
      var activeRound = ((Math.round(currentPos) % n) + n) % n;

      cardNodes.forEach(function (card, i) {
        var diff = nearestOffset(i, currentPos);
        var abs = Math.abs(diff);

        card.classList.toggle("is-center", i === activeRound && abs < 0.35);

        if (abs > 2.4) {
          card.style.opacity = "0";
          card.style.pointerEvents = "none";
          card.style.zIndex = "0";
          card.style.transform = "translate3d(" + (diff * spread * 0.85).toFixed(1) + "px,22px,-320px) scale(0.62) rotateY(" + (diff > 0 ? -24 : 24) + "deg)";
          return;
        }

        var centerFactor = Math.max(0, 1 - Math.min(1, abs));
        var tx = diff * spread;
        var tz = centerFactor * 280 - 210;
        var ty = (1 - centerFactor) * 22 - 6;
        var sc = 0.68 + centerFactor * 0.38;
        var ry = -diff * 17;
        var op = abs <= 1 ? 1 - abs * 0.24 : Math.max(0, 0.76 - (abs - 1) * 0.55);

        card.style.opacity = op.toFixed(3);
        card.style.pointerEvents = abs < 1.35 ? "auto" : "none";
        card.style.zIndex = String(Math.round(20 - abs * 6));
        card.style.transform = "translate3d(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px," + tz.toFixed(1) + "px) scale(" + sc.toFixed(3) + ") rotateY(" + ry.toFixed(1) + "deg)";
      });

      requestAnimationFrame(renderFrame);
    }

    syncCaption(0, false);
    syncDots(0);
    lastCenter = 0;
    requestAnimationFrame(renderFrame);

    return {
      resize: function () {
        currentPos = targetPos;
      }
    };
  }

  var sweetShowcase = initShowcase("#sweetBlock", "sweet", 0.35);
  var savouryShowcase = initShowcase("#savouryBlock", "savoury", 0.35);
  addEventListener("resize", function () {
    if (sweetShowcase) sweetShowcase.resize();
    if (savouryShowcase) savouryShowcase.resize();
  });

  // ===== Navigation, Marquee, Scroll & Hero Stage =====
  if ($("#close")) $("#close").onclick = cm;
  if ($("#modal")) {
    $("#modal").onclick = function (e) {
      if (e.target === this) cm();
    };
  }
  if ($("#tyClose")) $("#tyClose").onclick = closeTy;
  if ($("#tyDone")) $("#tyDone").onclick = closeTy;
  if ($("#thankModal")) {
    $("#thankModal").onclick = function (e) {
      if (e.target === this) closeTy();
    };
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      cm();
      closeTy();
    }
  });

  var mq = $("#mq");
  if (mq) {
    var w = [
      "Sugar Cookies · PKR 650",
      "Chocolate Dip Sauce · PKR 180",
      "Cakes · PKR 2,500",
      "Donuts · PKR 800",
      "Brownies · PKR 900",
      "Cupcakes · PKR 1,500",
      "Sweet Rolls · PKR 850",
      "BBQ Samosa · PKR 750",
      "Spring Roll · PKR 750",
      "Wontons · PKR 900",
      "Chicken Cheese Balls · PKR 1,400",
      "Chicken Bread · PKR 1,400",
      "Chicken Kabab · PKR 1,100",
      "Chili Oil · PKR 650"
    ];
    var h = "";
    for (var i = 0; i < 4; i++) {
      w.forEach(function (x) {
        h += "<span>" + x + "</span>";
      });
    }
    mq.innerHTML = h;
  }

  var burger = $("#burger");
  var menu = $("#menu");
  if (burger && menu) {
    burger.onclick = function () {
      var o = menu.classList.toggle("open");
      this.setAttribute("aria-expanded", String(o));
    };
    document.querySelectorAll("#menu a").forEach(function (a) {
      a.onclick = function () {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      };
    });
  }

  var hd = $("#hd");
  function sc() {
    if (hd) hd.classList.toggle("solid", scrollY > 30);
  }
  sc();
  addEventListener("scroll", sc, { passive: true });

  var st = $("#stage");
  if (st && matchMedia("(pointer:fine)").matches) {
    document.addEventListener("mousemove", function (e) {
      st.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(2));
      st.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(2));
    });
  }

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (x) {
      if (x.isIntersecting) {
        x.target.classList.add("on");
        io.unobserve(x.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".rv").forEach(function (e) {
    io.observe(e);
  });

  var yrEl = $("#yr");
  if (yrEl) yrEl.textContent = String(new Date().getFullYear());

  // ===== Cart List + Custom Item + Price Total =====
  var list = $("#cartList");
  function renderCartList() {
    syncBadges();
    var items = Cart.items();
    var placeBtn = $("#placeBtn");
    if (placeBtn) placeBtn.disabled = !items.length;
    if (!list) return;

    if (!items.length) {
      list.innerHTML = '<div class="empty"><p>Your cart is empty.</p><a class="btn" href="#creations">Browse our creations</a></div>';
      return;
    }

    var subtotal = 0;
    var hasUnpriced = false;

    var rowsHtml = items.map(function (it, i) {
      var unitP = typeof it.price === "number" && it.price > 0 ? it.price : lookupPrice(it.name);
      var lineTotal = unitP * (it.qty || 1);
      if (unitP > 0) subtotal += lineTotal;
      else hasUnpriced = true;

      var priceText = unitP > 0 ? fmtPkr(lineTotal) : "Custom quote";
      return '<div class="cart-row"><b>' + esc(it.name) + ' <small style="opacity:.7">(' + esc(priceText) + ')</small></b>' +
        '<div class="qty"><button type="button" data-a="dec" data-i="' + i + '" aria-label="Less">&minus;</button><span>' + it.qty + '</span><button type="button" data-a="inc" data-i="' + i + '" aria-label="More">+</button></div>' +
        '<button class="rm" type="button" data-a="rm" data-i="' + i + '">Remove</button></div>';
    }).join("");

    var totalLine = '<div class="cart-total-bar" style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;margin-top:6px;border-top:1.5px solid rgba(62,29,18,.16);font-weight:600">' +
      '<span>Estimated Subtotal</span><span>' + fmtPkr(subtotal) + (hasUnpriced ? " + custom" : "") + '</span></div>';

    list.innerHTML = rowsHtml + totalLine;
  }

  if (list) {
    list.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-a]");
      if (!b) return;
      var i = +b.dataset.i;
      var it = Cart.items()[i];
      if (!it) return;
      if (b.dataset.a === "inc") Cart.setQty(i, it.qty + 1);
      else if (b.dataset.a === "dec") Cart.setQty(i, it.qty - 1);
      else Cart.remove(i);
    });
  }

  function addCustom() {
    var inp = $("#customName");
    if (!inp) return;
    var v = inp.value.trim();
    if (!v) return;
    Cart.add(v.slice(0, 60), 1, 0);
    inp.value = "";
  }

  if ($("#customAdd")) $("#customAdd").onclick = addCustom;
  if ($("#customName")) {
    $("#customName").addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        addCustom();
      }
    });
  }

  if ($("#idea")) {
    $("#idea").onclick = function () {
      setTimeout(function () {
        var inp = $("#customName") || $("#n");
        if (inp) inp.focus({ preventScroll: true });
      }, 650);
    };
  }

  // ===== Delivery Date Min = Tomorrow =====
  var ddEl = $("#dd");
  if (ddEl) {
    var t = new Date();
    t.setDate(t.getDate() + 1);
    ddEl.min = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
  }

  // ===== Checkout Form + Webhook Submission =====
  var phEl = $("#ph");
  if (phEl) {
    phEl.addEventListener("input", function () {
      this.value = this.value.replace(/\D/g, "");
    });
  }

  function clearErr() {
    document.querySelectorAll(".field-err").forEach(function (x) {
      x.classList.remove("field-err");
    });
    var st = $("#st");
    if (st) st.textContent = "";
  }

  function err(el, msg) {
    clearErr();
    var box = (el && el.closest(".ig")) || el;
    if (box) {
      void box.offsetWidth;
      box.classList.add("field-err");
    }
    var st = $("#st");
    if (st) st.textContent = msg;
    if (el && typeof el.focus === "function") el.focus({ preventScroll: false });
  }

  ["n", "ph", "em", "area", "ad", "karachi"].forEach(function (id) {
    var el = $("#" + id);
    if (!el) return;
    el.addEventListener("input", clearErr);
    el.addEventListener("change", clearErr);
  });

  var checkoutForm = $("#checkoutForm");
  if (checkoutForm) {
    checkoutForm.onsubmit = function (e) {
      e.preventDefault();
      clearErr();

      var items = Cart.items();
      var st = $("#st");
      if (!items.length) {
        if (st) st.textContent = "Your cart is empty. Please add at least one item.";
        return;
      }

      var name = ($("#n") && $("#n").value.trim()) || "";
      var digits = (($("#ph") && $("#ph").value) || "").replace(/\D/g, "").replace(/^0/, "");
      var user = (($("#em") && $("#em").value) || "").trim().toLowerCase().replace(/@gmail\.com$/, "");
      var area = ($("#area") && $("#area").value.trim()) || "";
      var addr = ($("#ad") && $("#ad").value.trim()) || "";
      var dd = ($("#dd") && $("#dd").value) || "";
      var custom = ($("#cu") && $("#cu").value.trim()) || "";
      var karachiChecked = Boolean($("#karachi") && $("#karachi").checked);

      if (!name) return err($("#n"), "Please enter your name.");
      if (!/^3\d{9}$/.test(digits)) return err($("#ph"), "Please enter a valid Pakistani mobile number, like 03XXXXXXXXX.");
      if (!/^[a-z0-9.]{6,30}$/.test(user)) return err($("#em"), "Please enter a valid Gmail username (6 to 30 letters, numbers or dots).");
      if (area.length < 3) return err($("#area"), "Please enter your area in Karachi (for example Clifton or Gulshan).");
      if (addr.length < 10 || addr.split(/\s+/).length < 3) return err($("#ad"), "Please enter your complete address (house/flat no., street/block).");
      if (dd && ddEl && ddEl.min && dd < ddEl.min) return err($("#dd"), "Please choose a delivery date at least 1 day from today.");
      if (!karachiChecked) return err($("#karachi"), "We deliver in Karachi only. Please confirm your address is in Karachi.");

      var subtotal = items.reduce(function (s, i) {
        var u = typeof i.price === "number" && i.price > 0 ? i.price : lookupPrice(i.name);
        return s + u * (i.qty || 1);
      }, 0);

      var summary = items.map(function (i) {
        return i.name + " x" + i.qty;
      }).join(", ") + " (" + fmtPkr(subtotal) + ")";
      var total = items.reduce(function (s, i) {
        return s + i.qty;
      }, 0);
      var oid = "CR-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).toUpperCase().slice(2, 5);

      var payload = {
        orderId: oid,
        name: name,
        phone: "+92" + digits,
        email: user + "@gmail.com",
        product: summary,
        quantity: total,
        estimatedTotalPkr: subtotal,
        items: items,
        customization: custom,
        address: area + ", " + addr + ", Karachi",
        city: "Karachi",
        deliveryDate: dd || "Not specified"
      };

      var btn = $("#placeBtn");
      if (btn) {
        btn.disabled = true;
        btn.textContent = "Sending...";
      }

      function fail(msg) {
        if (btn) {
          btn.disabled = false;
          btn.textContent = "Confirm My Order";
        }
        if (st) {
          st.textContent = msg || "Order could not be sent right now. Please check your internet and try again.";
        }
      }

      if (!ORDER_WEBHOOK) {
        Cart.clear();
        openTy();
        if (btn) {
          btn.disabled = false;
          btn.textContent = "Confirm My Order";
        }
        return;
      }

      fetch(ORDER_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) {
          if (!r.ok) throw new Error("Webhook failed (" + r.status + ")");
          Cart.clear();
          if ($("#oid")) $("#oid").textContent = "Order " + oid;
          if ($("#sumTxt")) $("#sumTxt").textContent = summary;
          var mainCol = $("#mainCol");
          if (mainCol) {
            mainCol.querySelectorAll(".co-card").forEach(function (c) {
              c.hidden = true;
            });
          }
          if ($("#success")) $("#success").hidden = false;
          if (btn) {
            btn.disabled = false;
            btn.textContent = "Confirm My Order";
          }
          window.scrollTo({ top: 0, behavior: "smooth" });
        })
        .catch(function (errObj) {
          fail("Order could not be sent right now (" + (errObj && errObj.message ? errObj.message : "network/webhook issue") + "). Please try again.");
        });
    };
  }

  renderCartList();
})();