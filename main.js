
const productsGrid = document.getElementById("productsGrid");
const brandsGrid = document.getElementById("brandsGrid");

let cartModal = document.getElementById("cartModal");

let closeModal = document.getElementById("closeCartModal");

let cartItems = document.getElementById("cartItems");

let cartCount = document.getElementById("cartCount");

let cartTotal = document.getElementById("cartTotal");

let checkoutBtn = document.getElementById("checkoutBtn");

let login = document.getElementById("login");

let user = document.getElementById("user");

let searchInput = document.getElementById("searchInput");
let logo = document.getElementById("logo");

// all elements 

const toggleMenu = document.querySelector('.toggle-menu');

const navBar = document.querySelector('.navbar');

const Categories = document.querySelector('.Categories');

toggleMenu.addEventListener('click', () => {
    // console.log("hello")

    navBar.classList.toggle('active');
    Categories.classList.toggle("active");
})

logo.addEventListener("click", () => {

  window.location.href = 'index.html';

})
login.addEventListener('click', () => {

   window.location.href = 'auth.html'
   
})
checkoutBtn.addEventListener('click', () => {

Swal.fire({
  title: "Are you sure Order",
  text: "You won't be able to Get Back ",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "rgba(189, 61, 61, 1)",
  confirmButtonText: "Yes Proceed"
}).then((result) => {
  if (result.isConfirmed) {
    Swal.fire({
      title: "Ordered",
      text: "Your Order has been Successfully Sent.",
      icon: "success"
    });
  }
});

cartModal.classList.remove("active");

localStorage.removeItem('cart');
calculatePro();
countPro();

})
// document.addEventListener("DOMContentLoaded", () => {
  
// window.location.href = 'auth.html';
// })
countPro();
introCart();
calculatePro();
// const api = "https://newsdata.io/api/1/latest?  apikey=pub_dd4ec0ddd26f4775aeaf3a5c7738c833"

const api = 'products.json';

let currentProducts = [];

  async  function fetchProducts () {

    try{

     const response =  await fetch(api);
   
        let data = await response.json();
        // console.log(data.latest_products[0].categories);      
        introProduct(data.latest_products); 
        fetchBrands(data.brands);     
    }catch{

    }
 }
 fetchProducts();

 let categoryFilter = document.getElementById('categoryFilter');

 categoryFilter.addEventListener("click", () => {

fetchCategories();

// window.location.href = 'auth.html';

 });

function fetchCategories(){
 
    fetch(`${api}`)
    .then((response) =>  response.json())
    .then((data) => //console.log(data.latest_products[0].categories)
    categoryFilter.innerHTML = `
    <option value="all">All Categories</option>
    <option value="${data.latest_products[0].categories}">${data.latest_products[0].categories[0]}</option>
    <option value="${data.latest_products[1].categories}">${data.latest_products[1].categories[0]}</option>
    <option value="${data.latest_products[2].categories}">${data.latest_products[2].categories[1]}</option>
    <option value="${data.latest_products[3].categories}">${data.latest_products[3].categories[0]}</option>
    <option value="${data.latest_products[4].categories}">${data.latest_products[4].categories[0]}</option>
    <option value="${data.latest_products[6].categories}">${data.latest_products[6].categories[1]}</option>
    <option value="${data.latest_products[7].categories}">${data.latest_products[7].categories[1]}</option>
    <option value="${data.latest_products[9].categories}">${data.latest_products[9].categories[0]}</option>
    
    `
    );

   
 }
 
function introProduct(products){
 
  currentProducts = products;
 let newProducts = products.map(product => {
    return `
    <div class="product-card">
    <img src="${product.image}" alt="${product.name}" class="product-image">
    <div class="product-info">
    <h3>${product.name}</h3>
    <a href="${product.categories}" class="product-category">${product.categories}</a>
    <div class="rating">
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>
    </div>
    <p class="product-price"> $${product.price}</p>
    <button class="addbtn" data-id="${product.id}">Add To Cart  <i class="fa-solid fa-cart-shopping"></i></button>
  </div>
</div>
    `;
    }).join("");

productsGrid.innerHTML =  newProducts;

//  addcart

productsGrid.querySelectorAll(".addbtn").forEach(button => {
  button.addEventListener("click", () => {

    // window.location.href = 'auth.html';

    let { id } = button.dataset;
    //  console.log(id);
    let product = currentProducts.find((product) => product.id == id);
    // console.log(product)
    addCart(product);

  })
});
 }
// search input
 searchInput.addEventListener("click", () => {
 fetchProducts();
  
 })

 
 function addCart(pro){
 
  let cartPr = JSON.parse(localStorage.getItem('cart')) || [];
   console.log(cartPr)

  let existPr = cartPr.find(cart => cart.id == pro.id);

  if(existPr){
    existPr.quantity += 1;
  }else{
    cartPr.push({...pro, quantity: 1});
  }
  // cartPr.push(pro)
  localStorage.setItem('cart', JSON.stringify(cartPr));
  countPro();
 }

//  Intro Cart Item
cartBtn.addEventListener("click", () => {
  cartModal.classList.toggle("active");
  introCart()
})

closeModal.addEventListener('click', () => {
  cartModal.classList.remove("active");

})

function introCart(){

let cartPr = JSON.parse(localStorage.getItem('cart')) || [];

// console.log(cartPr);

  cartItems.innerHTML = cartPr.map((pr) => `<div class="cart-item">
      <img src="${pr.image}" alt="${pr.name}">
      <div class="cart-item-details">
        <h4>${pr.name}</h4>
        <p>$${pr.price} × ${pr.quantity}</p>
      </div>
      <div class="cart-item-actions">
        <button class="quantity-btn" data-id="${
          pr.id
        }" data-action="decrease">-</button>
        <span>${pr.quantity}</span>
        <button class="quantity-btn" data-id="${
          pr.id
        }" data-action="increase">+</button>
      </div>
    </div>
    `
    ).join("");
  
 cartItems.querySelectorAll(".quantity-btn").forEach(quantityBtn => {
  quantityBtn.addEventListener("click", () => {

     const id = quantityBtn.dataset.id;

        const action = quantityBtn.dataset.action;

        let cartItem = cartPr.find(pr => pr.id == id);

        // console.log(cartItem);

        if(action == 'increase'){
          cartItem.quantity += 1;

          localStorage.setItem('cart', JSON.stringify(cartPr));
        }else if(action == 'decrease'){
          cartItem.quantity -= 1;

          if(cartItem.quantity === 0){
            cartPr = cartPr.filter(crt => crt.id != id);

            localStorage.setItem('cart', JSON.stringify(cartPr));
          }
         
          localStorage.setItem('cart', JSON.stringify(cartPr));
        }
        countPro();

        introCart();
  });
 });

}

function countPro() {

  let cartPr = JSON.parse(localStorage.getItem('cart')) || [];

  cartCount.textContent = cartPr.length;
  // console.log(cartCount)

  calculatePro();
  

}

function calculatePro() {

  let cartPr = JSON.parse(localStorage.getItem('cart')) || [];
  
  let total = cartPr.reduce((sum,item) => sum + (item.quantity * item.price), 0);
  // console.log(total)

  cartTotal.textContent = `$${total}.00`;
}
   
// brands
 let crntBrands = [];

 function fetchBrands(brands){
 
  crntBrands = brands;
 let newBrands = brands.map(brand => {
    return `
    <div class="brand-card">
  <img src="${brand.logo}" alt="${brand.website}" class="brand-image">
    `;
    }).join("");

  brandsGrid.innerHTML =  newBrands;
 
 }
// users 


function onlineUser(){

  
  const users = JSON.parse(localStorage.getItem('users')) || [];

  // console.log(users[0].username);

  user.textContent = users[0].username;

}
onlineUser();





