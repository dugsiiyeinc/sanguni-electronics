
const productDetails = document.getElementById("productDetails");

const apiDetail = 'productdetailes.json';

let detailPro = [];

  async  function fetchProducts () {

    try{

     const response =  await fetch(apiDetail);
   
        let data = await response.json();
        // console.log(data.ComputerAccessories[0]);   
      
    //  getProductDetails(data.ComputerAccessories);
     getProductDetails(data.CameraAccessories);

    }catch(error){
        console.error(error);
    }
 }
 fetchProducts();

 
 function getProductDetails(details){
 
    detailPro = details;

    const newDetailProduct = details.map(dtl => {
     return `
    <div class="product-card">
    <img src="${dtl.image}" alt="${dtl.name}" class="product-image">
    <div class="product-info">
    <h3>${dtl.name}</h3>
    <a href="${dtl.category}" class="product-category">${dtl.category}</a>
    <div class="rating">
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>
    <i class="fa-regular fa-star"></i>
    </div>
    <p class="product-price"> $${dtl.price}</p>
    <button class="addbtn" data-id="${dtl.id}">Add To Cart  <i class="fa-solid fa-cart-shopping"></i></button>
  </div>
</div>
        `;
    }).join("");

    productDetails.innerHTML = newDetailProduct;;

    // console.log(productDetailsGrid);
    
  productDetails.querySelectorAll(".addbtn").forEach(button => {
  button.addEventListener("click", () => {

    // window.location.href = 'auth.html';

    let { id } = button.dataset;
    //  console.log(id);
    let detailProduct = details.find((dtl) => dtl.id == id);
    // console.log(product)
    addCart(detailProduct);
 
})
}
)}

 function addCart(pro){
 
  let cartPr = JSON.parse(localStorage.getItem('cart')) || [];
  //  console.log(cartPr)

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

