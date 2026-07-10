/*=========================================
            GAMEVERSE v2
=========================================*/

/*==============================
        LOADER
==============================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

            }, 1000);

        }, 1800);

    }

});


/*==============================
        NAVBAR
==============================*/

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    navbar.classList.toggle("scrolled", window.scrollY > 80);

});


/*==============================
        EFECTO ESCRITURA
==============================*/

const heroTitle = document.querySelector(".hero h2");

const text = "WHERE LEGENDS BEGIN";

let current = 0;

function typingEffect() {

    if (!heroTitle) return;

    heroTitle.textContent = "";

    const timer = setInterval(() => {

        heroTitle.textContent += text[current];

        current++;

        if (current >= text.length) {

            clearInterval(timer);

        }

    }, 80);

}

window.addEventListener("load", () => {

    setTimeout(typingEffect, 2000);

});


/*==============================
        CONTADORES
==============================*/

document.querySelectorAll(".counter").forEach(counter => {

    const target = Number(counter.dataset.target);

    let value = 0;

    const timer = setInterval(() => {

        value += Math.ceil(target / 120);

        if (value >= target) {

            value = target;

            clearInterval(timer);

        }

        counter.textContent = value + "+";

    }, 20);

});


/*==============================
        TOAST
==============================*/

function showMessage(message) {

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 50);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => toast.remove(), 500);

    }, 3000);

}

/*==============================
            CARRITO
==============================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartPanel = document.getElementById("cartPanel");
const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

}

function updateCart() {

    if (!cartItems || !total) return;

    cartItems.innerHTML = "";

    let totalPrice = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p style="text-align:center;color:#999;">
                Tu carrito está vacío.
            </p>
        `;

        total.textContent = "Total: $0.00";

        return;

    }

    cart.forEach((game, index) => {

        totalPrice += game.price;

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `

            <div>

                <h4>${game.name}</h4>

                <p>$${game.price.toFixed(2)}</p>

            </div>

            <button class="remove-cart" data-index="${index}">
                ❌
            </button>

        `;

        cartItems.appendChild(item);

    });

    total.textContent = `Total: $${totalPrice.toFixed(2)}`;

    saveCart();

}

document.addEventListener("click", e => {

    if (e.target.classList.contains("remove-cart")) {

        const index = Number(e.target.dataset.index);

        cart.splice(index, 1);

        updateCart();

        showMessage("🗑 Producto eliminado");

    }

});

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", e => {

        e.stopPropagation();

        const game = {

            name: button.dataset.name,

            price: Number(button.dataset.price)

        };

        cart.push(game);

        updateCart();

        showMessage("🛒 Añadido al carrito");

        if (cartPanel) {

            cartPanel.classList.add("active");

        }

    });

});

if (cartBtn) {

    cartBtn.addEventListener("click", () => {

        cartPanel.classList.add("active");

    });

}

if (closeCart) {

    closeCart.addEventListener("click", () => {

        cartPanel.classList.remove("active");

    });

}

updateCart();

/*==============================
          FAVORITOS
==============================*/

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const favPanel = document.getElementById("favPanel");
const favBtn = document.getElementById("favBtn");
const closeFav = document.getElementById("closeFav");
const favItems = document.getElementById("favItems");

function saveFavorites() {

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

}

function updateFavorites() {

    if (!favItems) return;

    favItems.innerHTML = "";

    if (favorites.length === 0) {

        favItems.innerHTML = `
            <p style="text-align:center;color:#999;">
                ❤️ No tienes favoritos.
            </p>
        `;

        return;

    }

    favorites.forEach((game, index) => {

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `

            <div>

                <h4>${game.name}</h4>

                <p>$${game.price}</p>

            </div>

            <button class="remove-favorite"
                    data-index="${index}">

                ❌

            </button>

        `;

        favItems.appendChild(item);

    });

}

document.querySelectorAll(".fav").forEach(button => {

    const card = button.closest(".card");

    const game = {

        name: card.querySelector("h3").textContent,

        price: card.querySelector(".price").textContent

    };

    if (favorites.some(item => item.name === game.name)) {

        button.classList.add("active");

    }

    button.addEventListener("click", e => {

        e.stopPropagation();

        const exists = favorites.find(item => item.name === game.name);

        if (exists) {

            favorites = favorites.filter(item => item.name !== game.name);

            button.classList.remove("active");

            showMessage("💔 Eliminado de favoritos");

        } else {

            favorites.push(game);

            button.classList.add("active");

            showMessage("❤️ Añadido a favoritos");

        }

        saveFavorites();

        updateFavorites();

    });

});

document.addEventListener("click", e => {

    if (e.target.classList.contains("remove-favorite")) {

        const index = Number(e.target.dataset.index);

        favorites.splice(index, 1);

        saveFavorites();

        updateFavorites();

        document.querySelectorAll(".fav").forEach(btn => {

            const card = btn.closest(".card");

            const name = card.querySelector("h3").textContent;

            btn.classList.toggle(

                "active",

                favorites.some(item => item.name === name)

            );

        });

        showMessage("💔 Favorito eliminado");

    }

});

if (favBtn) {

    favBtn.addEventListener("click", () => {

        favPanel.classList.add("active");

    });

}

if (closeFav) {

    closeFav.addEventListener("click", () => {

        favPanel.classList.remove("active");

    });

}

updateFavorites();

/*==============================
        BUSCADOR
==============================*/

const searchBtn = document.getElementById("searchBtn");
const searchBox = document.getElementById("searchBox");
const closeSearch = document.getElementById("closeSearch");
const searchInput = document.getElementById("searchInput");

if (searchBtn && searchBox) {

    searchBtn.addEventListener("click", () => {

        searchBox.classList.add("active");

        searchInput.focus();

    });

}

if (closeSearch && searchBox) {

    closeSearch.addEventListener("click", () => {

        searchBox.classList.remove("active");

        searchInput.value = "";

        document.querySelectorAll(".game-item").forEach(card => {

            card.style.display = "";

        });

    });

}

if (searchInput) {

    searchInput.addEventListener("input", () => {

        const value = searchInput.value.toLowerCase();

        document.querySelectorAll(".game-item").forEach(card => {

            const title = card.querySelector("h3").textContent.toLowerCase();

            card.style.display = title.includes(value)
                ? ""
                : "none";

        });

    });

}

/*==============================
        MENU RESPONSIVE
==============================*/

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("nav");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

    });

}

/*==============================
        BOTON SUBIR
==============================*/

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        topBtn.style.display =

            window.scrollY > 500

            ? "flex"

            : "none";

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*==============================
            CHAT
==============================*/

const chatBtn = document.getElementById("chatBtn");
const chatBox = document.getElementById("chatBox");

if (chatBtn && chatBox) {

    chatBtn.addEventListener("click", () => {

        chatBox.classList.toggle("active");

    });

}

/*==============================
      CONTADOR OFERTA
==============================*/

const endDate = Date.now() + (2 * 24 * 60 * 60 * 1000);

function updateCountdown() {

    const distance = endDate - Date.now();

    if (distance <= 0) return;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(

        (distance % (1000 * 60 * 60 * 24))

        / (1000 * 60 * 60)

    );

    const minutes = Math.floor(

        (distance % (1000 * 60 * 60))

        / (1000 * 60)

    );

    const seconds = Math.floor(

        (distance % (1000 * 60))

        / 1000

    );

    const ids = {

        days,

        hours,

        minutes,

        seconds

    };

    Object.keys(ids).forEach(id => {

        const el = document.getElementById(id);

        if (el) {

            el.textContent =

                String(ids[id]).padStart(2, "0");

        }

    });

}

setInterval(updateCountdown, 1000);

updateCountdown();

/*==============================
        PARTICULAS
==============================*/

const particles = document.querySelector(".particles");

if (particles) {

    for (let i = 0; i < 25; i++) {

        const p = document.createElement("span");

        p.style.left = Math.random() * 100 + "%";

        p.style.animationDelay =

            Math.random() * 8 + "s";

        p.style.animationDuration =

            6 + Math.random() * 6 + "s";

        particles.appendChild(p);

    }

}

/*==============================
        SONIDO BOTONES
==============================*/

const hoverSound = new Audio(
    "https://assets.mixkit.co/sfx/preview/mixkit-game-click-1114.mp3"
);

hoverSound.volume = 0.15;

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("mouseenter", () => {

        hoverSound.currentTime = 0;

        hoverSound.play().catch(() => {});

    });

});

/*==============================
        MENSAJE INICIAL
==============================*/

setTimeout(() => {

    showMessage("🎮 Bienvenido a GameVerse");

}, 2500);