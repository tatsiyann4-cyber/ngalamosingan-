// Liste des iPhones
const products = [
    { id: 1, name: "iphone 16e", price: 900, image: "iphone16e.png" },
    { id: 2, name: "iphone 15", price: 800, image: "iphone15.png" },
    { id: 3, name: "iphone 14PRO", price: 850, image: "iphone14pro.png" },
    { id: 4, name: "iphone 13", price: 600, image: "iphone13.png" },
    { id: 5, name: "iphone 12", price: 500, image: "iphone12.png" },
    { id: 6, name: "iphone 11", price: 400, image: "iphone11.png" },
    { id: 7, name: "iphone 17pro max", price: 2500, image: "iphone17promax.png" },
    { id: 8, name: "iphone air", price: 150, image: "iphone.png" },
    { id: 9, name: "iphone 13pro max", price: 700, image: "iphone13promax.png" },
    { id: 10, name: "iphone 17pro", price: 2000, image: "iphone17pro.png" },
    { id: 11, name: "iphone 11pro max", price: 450, image: "iphone11promax.png" },
    { id: 12, name: "iphone 13pro", price: 650, image: "iphone13pro.png" },
    { id: 13, name: "iphone 7plus", price: 75, image: "iphone7.png" },
    { id: 14, name: "iphone 16pro max", price: 1000, image: "iphone16promax.png" },
    { id: 15, name: "iphone 6s", price: 50, image: "iphone6s.png" },
    { id: 16, name: "iphone 12pro max", price: 650, image: "iphone12promax.png" },
    { id: 17, name: "iphone 8plus", price: 85, image: "iphone8plus.png" },
    { id: 18, name: "iphone xs", price: 250, image: "iphonexs.png" },
    { id: 19, name: "iphone 15pro max", price: 899, image: "iphone15promax.png" },
    { id: 20, name: "iphone 5s", price: 40, image: "iphone5s.png" }
];

// Affichage dynamique des produits
const productsSection = document.getElementById('products');
products.forEach(prod => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
        <img src="${prod.image}" alt="${prod.name}">
        <h3>${prod.name}</h3>
        <p>${prod.price} €</p>
        <button class="add-cart-btn" data-id="${prod.id}">Ajouter au panier</button>
    `;
    productsSection.appendChild(div);
});

// Panier
let cart = [];

// Animation/message : ajout au panier
function showMessage(msg) {
    let msgDiv = document.createElement('div');
    msgDiv.innerText = msg;
    msgDiv.style.position = "fixed";
    msgDiv.style.top = "20px";
    msgDiv.style.left = "50%";
    msgDiv.style.transform = "translateX(-50%)";
    msgDiv.style.background = "#44b215b5";
    msgDiv.style.color = "#fff";
    msgDiv.style.padding = "1em 2em";
    msgDiv.style.borderRadius = "8px";
    msgDiv.style.zIndex = 9999;
    msgDiv.style.fontSize = "1.1em";
    msgDiv.style.boxShadow = "0 2px 8px rgba(44,178,21,0.14)";
    document.body.appendChild(msgDiv);
    setTimeout(() => {
        msgDiv.remove();
    }, 1200);
}

function animateAddToCart(btn) {
    btn.style.transform = "scale(1.12)";
    btn.style.background = "#44b215b5";
    setTimeout(() => {
        btn.style.transform = "";
        btn.style.background = "";
    }, 350);
}

// Gestion des boutons "Ajouter au panier"
document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const id = parseInt(btn.getAttribute('data-id'));
        addToCart(id, btn);
    });
});

// Ajout au panier avec animation et message
function addToCart(id, btn=null) {
    const prod = products.find(p => p.id === id);
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += 1;
    } else {
        cart.push({ ...prod, qty: 1 });
    }
    updateCartCount();
    showMessage(`${prod.name} ajouté au panier !`);
    if (btn) animateAddToCart(btn);

    // Sur mobile, ouvre automatiquement le panier
    if (window.innerWidth < 600) {
        showCart();
        setTimeout(() => {
            document.getElementById('cart').scrollIntoView({ behavior: "smooth" });
        }, 300);
    }
}

// Affichage du nombre d'articles dans le panier
function updateCartCount() {
    document.getElementById('cart-count').innerText = cart.reduce((acc, item) => acc + item.qty, 0);
}

// Affichage du panier
function showCart() {
    document.getElementById('cart').classList.remove('hidden');
    const items = document.getElementById('cart-items');
    items.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        items.innerHTML += `<li>${item.name} x ${item.qty} (${item.price * item.qty} €)</li>`;
        total += item.price * item.qty;
    });
    document.getElementById('cart-total').innerText = total;
}

// Cacher le panier
function hideCart() {
    document.getElementById('cart').classList.add('hidden');
}