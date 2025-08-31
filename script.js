// ---------- UTILS ----------
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const BDT = n => `৳${Number(n).toLocaleString('en-BD')}`;

function lsGet(k, d) {
    try { return JSON.parse(localStorage.getItem(k)) ?? d; }
    catch (e) { return d; }
}
function lsSet(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
function escapeHtml(s) { if (!s) return ''; return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'); }

// Initial product data with images (40 products as requested)
const PRODUCTS = [
    {id:1, name:'Miniket Rice 5kg', image:'images/rice.jpeg', price:760, discount:8, desc:'Premium miniket rice, perfect for daily meals.'},
    {id:2, name:'BB Rice 5kg', image:'images/bbrice.jpeg', price:820, discount:5, desc:'High-quality parboiled rice, a staple for every kitchen.'},
    {id:3, name:'Soybean Oil 2L', image:'images/oil.jpeg', price:420, discount:5, desc:'Refined soybean oil, ideal for cooking and frying.'},
    {id:4, name:'Mustard Oil 1L', image:'images/mustard.jpeg', price:360, discount:10, desc:'Cold-pressed mustard oil, full of rich flavor.'},
    {id:5, name:'Ghee 500g', image:'images/ghee.jpeg', price:540, discount:0, desc:'Pure dairy ghee, adds rich taste to dishes.'},
    {id:6, name:'Fresh Milk 1L', image:'images/milk.jpeg', price:95, discount:0, desc:'UHT treated fresh milk, great for daily use.'},
    {id:7, name:'Brown Eggs 12pc', image:'images/egg.jpeg', price:180, discount:12, desc:'Farm-fresh brown eggs, a healthy choice.'},
    {id:8, name:'Whole Wheat Bread', image:'images/bread.jpeg', price:80, discount:0, desc:'Soft and healthy whole wheat loaf.'},
    {id:9, name:'Banana (Dozen)', image:'images/banana.jpeg', price:120, discount:10, desc:'Fresh bananas, great for a quick snack.'},
    {id:10, name:'Sugar 1kg', image:'images/sugar.jpeg', price:160, discount:0, desc:'Fine grain refined sugar 1kg.'},
    {id:11, name:'Lentil (Masoor Dal) 1kg', image:'images/lentil.jpeg', price:140, discount:5, desc:'Red lentil (masoor dal), a classic staple.'},
    {id:12, name:'Atta Flour 2kg', image:'images/ata.jpeg', price:120, discount:0, desc:'Whole wheat atta flour 2kg, for soft rotis.'},
    {id:13, name:'Tea Leaves 200g', image:'images/tea.jpeg', price:110, discount:10, desc:'Premium black tea leaves for a refreshing cup.'},
    {id:14, name:'Coffee Powder 100g', image:'images/coffee.jpeg', price:280, discount:0, desc:'Instant coffee powder for a quick energy boost.'},
    {id:15, name:'Salt 1kg', image:'images/salt.jpeg', price:40, discount:0, desc:'Iodized salt 1kg.'},
    {id:16, name:'Turmeric Powder 200g', image:'images/tpowder.jpeg', price:90, discount:5, desc:'Pure turmeric powder, adds color and flavor.'},
    {id:17, name:'Chili Powder 200g', image:'images/chili.jpeg', price:100, discount:0, desc:'Spicy chili powder for a fiery taste.'},
    {id:18, name:'Cumin Powder 100g', image:'images/cpowder.jpeg', price:120, discount:0, desc:'Ground cumin powder, for rich aromas.'},
    {id:19, name:'Potato 1kg', image:'images/potato.jpeg', price:45, discount:0, desc:'Fresh potatoes, great for any meal.'},
    {id:20, name:'Onion 1kg', image:'images/onion.jpeg', price:60, discount:0, desc:'Fresh onions, a kitchen essential.'},
    {id:21, name:'Tomato 500g', image:'images/laltomato.webp', price:50, discount:0, desc:'Ripe tomatoes, ideal for curries and salads.'},
    {id:22, name:'Carrot 500g', image:'images/carrot.jpeg', price:40, discount:10, desc:'Fresh carrots, crisp and healthy.'},
    {id:23, name:'Cucumber 500g', image:'images/cucumber.jpeg', price:30, discount:0, desc:'Fresh cucumbers, perfect for salads.'},
    {id:24, name:'Garlic 250g', image:'images/garlic.jpeg', price:50, discount:0, desc:'Fresh garlic, adds a pungent flavor.'},
    {id:25, name:'Ginger 250g', image:'images/ginger.jpeg', price:60, discount:0, desc:'Fresh ginger, a must-have for cooking.'},
    {id:26, name:'Capsicum 250g', image:'images/capcicum.jpeg', price:80, discount:15, desc:'Green capsicum, adds a sweet and tangy flavor.'},
    {id:27, name:'Lemon 4pc', image:'images/lemon.jpeg', price:25, discount:0, desc:'Fresh lemons, for a zesty twist.'},
    {id:28, name:'Coconut Oil 500ml', image:'images/coil.jpeg', price:180, discount:0, desc:'Pure coconut oil, great for cooking and hair.'},
    {id:29, name:'Honey 250g', image:'images/honey.jpeg', price:250, discount:5, desc:'Pure honey, a natural sweetener.'},
    {id:30, name:'Jam 500g', image:'images/jam.jpeg', price:150, discount:10, desc:'Mixed fruit jam, perfect for breakfast.'},
    {id:31, name:'Mayonnaise 250g', image:'images/nes.jpeg', price:180, discount:5, desc:'Creamy mayonnaise, great for sandwiches.'},
    {id:32, name:'Peanut Butter 350g', image:'images/pinnut.jpeg', price:220, discount:0, desc:'Creamy peanut butter, a protein-rich snack.'},
    {id:33, name:'Ketchup 500g', image:'images/katchup.jpeg', price:130, discount:0, desc:'Tomato ketchup, the perfect dip.'},
    {id:34, name:'Chocolate Cookies 150g', image:'images/cokies.jpeg', price:85, discount:10, desc:'Delicious chocolate chip cookies.'},
    {id:35, name:'Snacks (Chips) 100g', image:'images/snakcs.jpeg', price:50, discount:0, desc:'Assorted potato chips for a quick snack.'},
    {id:36, name:'Noodles 250g', image:'images/nooddles.jpeg', price:75, discount:0, desc:'Instant noodles, easy and fast.'},
    {id:37, name:'Instant Soup Mix', image:'images/soup.jpeg', price:90, discount:5, desc:'Chicken flavor soup mix.'},
    {id:38, name:'Soft Drink 250ml', image:'images/drinks.jpeg', price:30, discount:0, desc:'Carbonated soft drink.'},
    {id:39, name:'Mineral Water 1L', image:'images/water.jpeg', price:25, discount:0, desc:'Pure mineral water.'},
    {id:40, name:'Baby Diapers (Medium)', image:'images/baby.jpeg', price:450, discount:10, desc:'Medium size baby diapers pack.'},
];

// Seed localStorage if not present and if it's not a fresh install
if (!localStorage.getItem('products')) {
    lsSet('products', PRODUCTS);
}
if (!localStorage.getItem('users')) {
    lsSet('users', [
        {name: 'Admin User', email: 'admin@groceries.shop', phone: '01712345678', address: 'Admin Address', password: 'admin', role: 'admin'}
    ]);
}
if (!localStorage.getItem('orders')) {
    lsSet('orders', []);
}

// ---------- Auth & Session ----------
const sessionKey = 'og_session';
function setSession(email) { lsSet(sessionKey, email ? { email } : null); }
function getSession() { return lsGet(sessionKey, null); }
function currentUser() { const s = getSession(); return s ? lsGet('users', []).find(u => u.email === s.email) : null; }
function isUserAdmin() { const u = currentUser(); return u && u.role === 'admin'; }

function registerUser({ name, email, phone, address, password }) {
    const users = lsGet('users', []);
    if (users.find(u => u.email === email)) throw new Error('Email already registered');
    users.push({ name, email, phone, address, password });
    lsSet('users', users);
}
function loginUser(email, password) {
    const users = lsGet('users', []);
    const u = users.find(x => x.email === email && x.password === password);
    if (!u) throw new Error('Invalid credentials');
    setSession(email);
    return u;
}
function updateCurrentUser(partial) {
    const u = currentUser();
    if (!u) return;
    const users = lsGet('users', []);
    const idx = users.findIndex(x => x.email === u.email);
    users[idx] = { ...users[idx], ...partial };
    lsSet('users', users);
}

// ---------- Cart ----------
function cartKey() { const s = getSession(); return s ? `cart_${s.email}` : 'cart_guest'; }
function getCart() { return lsGet(cartKey(), []); }
function setCart(v) { lsSet(cartKey(), v); renderCart(); refreshCartCount(); }
function addToCart(pid) {
    const cart = getCart();
    const it = cart.find(x => x.id === pid);
    if (it) it.qty++;
    else cart.push({ id: pid, qty: 1 });
    setCart(cart);
}
function changeQty(pid, delta) {
    const cart = getCart();
    const it = cart.find(x => x.id === pid);
    if (!it) return;
    it.qty += delta;
    if (it.qty < 1) cart.splice(cart.indexOf(it), 1);
    setCart(cart);
}

// ---------- Orders ----------
function createOrder() {
    const u = currentUser();
    if (!u) throw new Error('Please login to place an order');
    const cart = getCart();
    if (cart.length === 0) throw new Error('Cart is empty');
    const prods = lsGet('products', []);
    const items = cart.map(c => {
        const p = prods.find(x => x.id === c.id);
        if (!p) return null;
        const price = Math.round(p.price * (1 - (p.discount || 0) / 100));
        return { id: p.id, name: p.name, qty: c.qty, price, image: p.image };
    }).filter(item => item !== null);
    const total = items.reduce((s, i) => s + i.qty * i.price, 0);
    const orders = lsGet('orders', []);
    const id = 'ORD' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const order = { id, email: u.email, items, total, status: 'PENDING', created: new Date().toISOString(), method: $('#co-method').value, notes: $('#co-notes').value };
    orders.unshift(order);
    lsSet('orders', orders);
    setCart([]);
    return order;
}

function myOrders() {
    const u = currentUser();
    return u ? lsGet('orders', []).filter(o => o.email === u.email) : [];
}

// ---------- Render functions ----------
function effectivePrice(p) { return Math.round(p.price * (1 - (p.discount || 0) / 100)); }

function renderProducts() {
    const prods = lsGet('products', []).slice();
    const q = $('#search').value.trim().toLowerCase();
    const sort = $('#sort').value;
    let filtered = prods.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    if (sort === 'price-asc') filtered.sort((a, b) => effectivePrice(a) - effectivePrice(b));
    if (sort === 'price-desc') filtered.sort((a, b) => effectivePrice(b) - effectivePrice(a));
    if (sort === 'discount-desc') filtered.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    $('#products').innerHTML = filtered.map(p => {
        const priceNow = effectivePrice(p);
        return `
            <div class="product-card">
                <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy">
                <div class="info">
                    <div class="price-row">
                        <div class="name">${escapeHtml(p.name)}</div>
                        ${p.discount ? `<div class="badge">${p.discount}% OFF</div>` : ''}
                    </div>
                    <div class="desc">${escapeHtml(p.desc)}</div>
                    <div class="price-row">
                        <div><span class="price">${BDT(priceNow)}</span>${p.discount ? `<span class="old">${BDT(p.price)}</span>` : ''}</div>
                        <button class="btn primary small" onclick="addToCart(${p.id})">Add to Cart</button>
                    </div>
                </div>
            </div>`;
    }).join('');
}

function renderCart() {
    const cart = getCart();
    const prods = lsGet('products', []);
    let total = 0;
    $('#cart-body').innerHTML = cart.map(c => {
        const p = prods.find(x => x.id === c.id);
        if (!p) return '';
        const price = effectivePrice(p);
        const subtotal = price * c.qty;
        total += subtotal;
        return `<tr>
            <td class="cart-item-name"><img src="${p.image}" alt="${escapeHtml(p.name)}"><div>${escapeHtml(p.name)}</div></td>
            <td>${BDT(price)}</td>
            <td>
                <button class="btn small" onclick="changeQty(${p.id},-1)">−</button>
                <span class="qty-display">${c.qty}</span>
                <button class="btn small" onclick="changeQty(${p.id},1)">+</button>
            </td>
            <td>${BDT(subtotal)}</td>
            <td><button class="btn danger small" onclick="changeQty(${p.id},-${c.qty})">Remove</button></td>
        </tr>`;
    }).join('');
    $('#cart-total').textContent = BDT(total);
}

function refreshCartCount() { $('#cart-count').textContent = getCart().reduce((s, i) => s + i.qty, 0); }

function renderDashboard() {
    const u = currentUser();
    const orders = myOrders();
    const spent = orders.reduce((s, o) => s + o.total, 0);
    $('#kpis').innerHTML = `
        <div class="kpi"><h3>Signed in as</h3><div class="big">${u ? escapeHtml(u.name) : 'Guest'}</div><div class="muted">${u ? escapeHtml(u.email) : 'Login to track orders'}</div></div>
        <div class="kpi"><h3>Orders</h3><div class="big">${orders.length}</div></div>
        <div class="kpi"><h3>Total Spent</h3><div class="big">${BDT(spent)}</div></div>
        <div class="kpi"><h3>Cart Items</h3><div class="big">${getCart().reduce((s, i) => s + i.qty, 0)}</div></div>`;
    $('#orders-body').innerHTML = orders.map((o, i) => `<tr><td>${i + 1}</td><td>${(new Date(o.created)).toLocaleString()}</td><td>${o.items.map(it => escapeHtml(it.name) + ' ×' + it.qty).join(', ')}</td><td>${BDT(o.total)}</td><td>${o.status}</td></tr>`).join('') || `<tr><td colspan="5" style="text-align:center;color:var(--muted)">No orders yet.</td></tr>`;
}

function prefillCheckout() {
    const u = currentUser();
    if (!u) return;
    $('#co-name').value = u.name || '';
    $('#co-phone').value = u.phone || '';
    $('#co-address').value = u.address || '';
}

// ---------- Admin Functions (FIXED) ----------
function renderAdminProducts() {
    const products = lsGet('products', []);
    $('#admin-product-list').innerHTML = products.map(p => `
        <tr>
            <td>${p.id}</td>
            <td>${escapeHtml(p.name)}</td>
            <td>${BDT(p.price)}</td>
            <td>
                <button class="btn small primary" onclick="editProduct(${p.id})">Edit</button>
                <button class="btn small danger" onclick="deleteProduct(${p.id})">Delete</button>
            </td>
        </tr>`).join('');
}

function addOrUpdateProduct(e) {
    e.preventDefault();
    const id = $('#admin-product-id').value;
    const name = $('#admin-product-name').value;
    const desc = $('#admin-product-desc').value;
    const price = parseFloat($('#admin-product-price').value);
    const discount = parseInt($('#admin-product-discount').value) || 0;
    const image = $('#admin-product-image').value;

    if (!name || isNaN(price) || !image) {
        alert('Please fill out all required fields (Name, Price, Image URL).');
        return;
    }

    let products = lsGet('products', []);

    if (id) {
        // Update existing product
        const index = products.findIndex(p => p.id == id);
        if (index !== -1) {
            products[index] = { id: parseInt(id), name, desc, price, discount, image };
        }
    } else {
        // Add new product
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, name, desc, price, discount, image });
    }

    lsSet('products', products);
    $('#admin-product-form').reset();
    $('#admin-product-id').value = '';
    $('#admin-submit-btn').textContent = 'Add Product';
    renderAdminProducts();
    renderProducts();
}

function editProduct(id) {
    const products = lsGet('products', []);
    const product = products.find(p => p.id === id);
    if (product) {
        $('#admin-product-id').value = product.id;
        $('#admin-product-name').value = product.name;
        $('#admin-product-desc').value = product.desc;
        $('#admin-product-price').value = product.price;
        $('#admin-product-discount').value = product.discount || 0;
        $('#admin-product-image').value = product.image;
        $('#admin-submit-btn').textContent = 'Update Product';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        let products = lsGet('products', []);
        products = products.filter(p => p.id !== id);
        lsSet('products', products);
        renderAdminProducts();
        renderProducts();
    }
}

// ---------- Tab switching ----------
function switchTab(tab) {
    if (tab === 'admin' && !isUserAdmin()) {
        alert('You do not have permission to access the admin panel.');
        return;
    }
    
    $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    $$('.panel').forEach(p => p.classList.toggle('active', p.id === `panel-${tab}`));
    
    if (tab === 'cart') renderCart();
    if (tab === 'checkout') { renderCart(); prefillCheckout(); }
    if (tab === 'dashboard') renderDashboard();
    if (tab === 'admin') renderAdminProducts();
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- Events ----------
$$('.tab').forEach(t => t.addEventListener('click', () => switchTab(t.dataset.tab)));
$$('.btn.ghost').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));

$('#reg-btn').addEventListener('click', () => {
    try {
        const u = { name: $('#reg-name').value.trim(), email: $('#reg-email').value.trim(), phone: $('#reg-phone').value.trim(), address: $('#reg-address').value.trim(), password: $('#reg-pass').value };
        if (!u.name || !u.email || !u.password) throw new Error('Name, email, and password are required.');
        registerUser(u);
        $('#reg-msg').textContent = 'Account created successfully! You can now log in.';
        $$('#panel-account input, #panel-account textarea').forEach(el => el.value = '');
    } catch (e) { $('#reg-msg').textContent = e.message; }
});

$('#log-btn').addEventListener('click', () => {
    try {
        const email = $('#log-email').value.trim(), pass = $('#log-pass').value;
        const user = loginUser(email, pass);
        $('#log-msg').textContent = 'Logged in successfully.';
        
        // Update UI based on user login
        $('#welcome').textContent = `Hi, ${user.name}`;
        $('#logoutBtn').style.display = 'inline-block';
        if (user.role === 'admin') {
            $('#admin-tab').style.display = 'inline-block';
        } else {
            $('#admin-tab').style.display = 'none';
        }
        
        switchTab('shop');
    } catch (e) { $('#log-msg').textContent = e.message; }
});

$('#logoutBtn').addEventListener('click', () => {
    setSession(null);
    $('#welcome').textContent = '';
    $('#logoutBtn').style.display = 'none';
    $('#admin-tab').style.display = 'none';
    switchTab('account');
});

$('#place-order').addEventListener('click', () => {
    try {
        if (!currentUser()) throw new Error('Please login before placing an order.');
        if (!getCart().length) throw new Error('Your cart is empty.');
        if (!$('#co-name').value.trim() || !$('#co-phone').value.trim() || !$('#co-address').value.trim()) throw new Error('Please complete delivery details.');
        updateCurrentUser({ name: $('#co-name').value.trim(), phone: $('#co-phone').value.trim(), address: $('#co-address').value.trim() });
        const ord = createOrder();
        $('#co-msg').textContent = `Order #${ord.id} confirmed! We will contact you soon.`;
        renderDashboard();
        refreshCartCount();
    } catch (e) { $('#co-msg').textContent = e.message; }
});

// Search / sort events
$('#search').addEventListener('input', renderProducts);
$('#sort').addEventListener('change', renderProducts);
$('#admin-product-form').addEventListener('submit', addOrUpdateProduct);

// Init
(function init() {
    $('#year').textContent = new Date().getFullYear();
    renderProducts();
    renderCart();
    refreshCartCount();
    const u = currentUser();
    if (u) {
        $('#welcome').textContent = `Hi, ${u.name}`;
        $('#logoutBtn').style.display = 'inline-block';
        if (isUserAdmin()) {
            $('#admin-tab').style.display = 'inline-block';
        } else {
            $('#admin-tab').style.display = 'none';
        }
    }
})();