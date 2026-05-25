const products = [
  {id:1, name:"Midnight Amber", price:199},
  {id:2, name:"Velvet Rose", price:219},
  {id:3, name:"Golden Signature", price:399},
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function save(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderProducts(){
  const container = document.getElementById("products");

  products.forEach(p=>{
    container.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>Perfume de luxo exclusivo</p>
        <b>R$ ${p.price}</b>
        <button onclick="add(${p.id})">Adicionar</button>
      </div>
    `;
  });
}

function add(id){
  const product = products.find(p => p.id === id);

  let item = cart.find(i => i.id === id);

  if(item){
    item.qty++;
  } else {
    cart.push({...product, qty:1});
  }

  save();
  renderCart();
}

function remove(id){
  cart = cart.filter(i => i.id !== id);
  save();
  renderCart();
}

function changeQty(id, value){
  let item = cart.find(i => i.id === id);
  if(!item) return;

  item.qty += value;

  if(item.qty <= 0){
    remove(id);
  }

  save();
  renderCart();
}

function renderCart(){
  const box = document.getElementById("cart-items");
  box.innerHTML = "";

  let total = 0;

  cart.forEach(i=>{
    total += i.price * i.qty;

    box.innerHTML += `
      <div style="margin-bottom:10px;">
        <b>${i.name}</b><br/>
        R$ ${i.price} x ${i.qty}<br/>
        <button onclick="changeQty(${i.id},1)">+</button>
        <button onclick="changeQty(${i.id},-1)">-</button>
        <button onclick="remove(${i.id})">remover</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = total;
}

function checkout(){
  let msg = "Olá! quero comprar:%0A";
  let total = 0;

  cart.forEach(i=>{
    msg += `- ${i.name} x${i.qty} R$ ${i.price * i.qty}%0A`;
    total += i.price * i.qty;
  });

  msg += `%0ATotal: R$ ${total}`;

  window.open("https://wa.me/5511999999999?text=" + msg);
}

renderProducts();
renderCart();