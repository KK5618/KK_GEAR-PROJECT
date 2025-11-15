/* ============================= PRODUCT DATA ============================= */
const products = [
    { id:1, name:"Pro Lifting Gloves",   price:29.99, img:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", new:true },
    { id:2, name:"Heavy Duty Belt",     price:49.99, img:"https://images.unsplash.com/photo-1605296867304-46d5465a13f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", new:true },
    { id:3, name:"Performance Shorts",  price:34.99, img:"https://images.unsplash.com/photo-1591195853828-11db59a44fb4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id:4, name:"Compression Vest",    price:39.99, img:"https://images.unsplash.com/photo-1629909613654-28e377c5d0b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id:5, name:"Ankle Socks (3-Pack)",price:14.99, img:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
    { id:6, name:"Squat Neck Pad",      price:19.99, img:"https://images.unsplash.com/photo-1626283755766-87b3b2e2de5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
];

/* ============================= STATE ============================= */
let cart = [];

/* ============================= DOM ============================= */
const productList   = document.getElementById('product-list');
const cartCount     = document.getElementById('cart-count');
const cartModal     = document.getElementById('cart-modal');
const cartItemsEl   = document.getElementById('cart-items');
const cartTotalEl   = document.getElementById('cart-total');
const closeModalBtn = document.querySelector('.close');
const checkoutBtn   = document.getElementById('checkout-btn');

/* ============================= RENDER PRODUCTS ============================= */
function renderProducts() {
    productList.innerHTML = products.map(p => `
        <div class="card" data-aos="fade-up" data-aos-delay="${(p.id-1)*100}">
            <div class="card-img-wrapper">
                ${p.new ? '<span class="new-badge">NEW</span>' : ''}
                <img src="${p.img}" alt="${p.name}">
            </div>
            <div class="card-body">
                <div class="card-title">${p.name}</div>
                <div class="card-price">$${p.price.toFixed(2)}</div>
                <button class="btn-add" onclick="addToCart(${p.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

/* ============================= CART LOGIC ============================= */
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(i => i.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ ...product, qty:1 });
    updateCartUI();
}
function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    if (item.qty === 0) cart = cart.filter(i => i.id !== id);
    updateCartUI();
}
function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
}
function updateCartUI() {
    const totalItems = cart.reduce((s,i)=>s+i.qty,0);
    cartCount.textContent = totalItems;
    renderCartItems();
    const totalPrice = cart.reduce((s,i)=>s+i.price*i.qty,0).toFixed(2);
    cartTotalEl.textContent = totalPrice;
}
function renderCartItems() {
    if (cart.length===0) {
        cartItemsEl.innerHTML = '<p style="text-align:center;color:#888;">Your cart is empty.</p>';
        return;
    }
    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.name} × ${item.qty}</span>
            <div class="qty-controls">
                <button onclick="changeQty(${item.id},-1)">–</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${item.id},1)">+</button>
                <button style="margin-left:.8rem;background:#ff6b6b;color:#fff;border:none;padding:0 .5rem;border-radius:4px;"
                        onclick="removeFromCart(${item.id})">Remove</button>
            </div>
            <span>$${(item.price*item.qty).toFixed(2)}</span>
        </div>
    `).join('');
}

/* ============================= MODAL ============================= */
document.querySelector('a[href="#cart"]').addEventListener('click', e=>{
    e.preventDefault();
    cartModal.classList.remove('hidden');
    updateCartUI();
});
closeModalBtn.addEventListener('click',()=>cartModal.classList.add('hidden'));
window.addEventListener('click', e=>{
    if (e.target===cartModal) cartModal.classList.add('hidden');
});

/* ============================= CHECKOUT (demo) ============================= */
checkoutBtn.addEventListener('click',()=>{
    const total = cartTotalEl.textContent;
    alert(`Checkout complete! Total: $${total}\n(This is a demo – no real payment processed.)`);
    cart = [];
    updateCartUI();
    cartModal.classList.add('hidden');
});

/* ============================= INIT ============================= */
renderProducts();
document.getElementById('year').textContent = new Date().getFullYear();
AOS.init({ once:true, duration:800 });