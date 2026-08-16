const cartIcon = document.querySelector('.storehbox');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');

const cardlist = document.querySelector('.card-list');
const cartlist = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartValue=document.querySelector('.count');

cartIcon.addEventListener('click', ()=> cartTab.classList.add('cart-tab-active'));
closeBtn.addEventListener('click',()=> cartTab.classList.remove('cart-tab-active'));





let productList =[];  

let cartProduct = [];

const updateTotals =()=>{
  let totalPrice =0;
  let totalQuantity=0;
  document.querySelectorAll(".item").forEach(item=>{

const quantity=parseInt(item.querySelector('.quantity-value').textContent)

    const price = parseFloat (item.querySelector('.item-total').textContent.replace('$',''));

    totalPrice+=price;
    totalQuantity+=quantity;
  });
  cartTotal.textContent= `$${totalPrice.toFixed(2)}`;
  cartValue.textContent=totalQuantity;
}

  /* emty array */


//    function datapass json 

// show cards 
const showcarts=()=>{
  productList.forEach(product=>{
    const orderCard=document.createElement('div');
    orderCard.classList.add('order-card');
    orderCard.innerHTML=`
     <div class="card-image">
      <img src="${product.image}" alt="">
    </div>
    <h4>${product.name}</h4>
    <h4 class="price">${product.price}</h4>
    <a href="#" class="card-btn   btn-card">Add to cart</a>
    `;
    cardlist.appendChild(orderCard);

    const  btncard= orderCard.querySelector('.btn-card');
   btncard.addEventListener('click',(e)=>{
    e.preventDefault();
    // alert('hello');
    addTocard(product);
   });
  });

}

// end 
  const addTocard =(product)=>{
    
const existingProduct = cartProduct.find(item => item.id===product.id);
if(existingProduct){
  alert('item already in your cart!');
  return;
}
cartProduct.push(product);
/* btn value  */ 
let quantity=1;    
let price = parseFloat(product.price.replace('$',''));

   const cartItem=document.createElement('div');
   cartItem.classList.add('item');
   cartItem.innerHTML = `
   <div class="item-image">
      <img src="${product.image}" alt="">
    </div>
    <div  class="details">
      <h4>${product.name}</h4>
      <h4  class="item-total">${product.price}</h4>
    </div>
    <div  class="flex">
<a href="#" class="quantity-btn   minus">
   <button class="minus">-</button>
</a>

  <h4 class="quantity-value">${quantity}</h4>

<a href="#" class="quantity-btn  plus">
    <button class="plus" >+</button>
</a>
    </div>
   `;
   cartlist.appendChild(cartItem);
   updateTotals();

// btn increase 

const plusBtn =cartItem.querySelector('.plus');
const  minusBtn =cartItem.querySelector('.minus')
const quantityValue= cartItem.querySelector('.quantity-value');
const itemTotal = cartItem.querySelector('.item-total');
// const counts=document.querySelectorAll('.count');
plusBtn.addEventListener('click',(e)=>{
e.preventDefault();
  if(quantity<57){
quantity++;
quantityValue.textContent=quantity;
itemTotal.textContent= `$${(price * quantity.toFixed(2))}`;
updateTotals();
  }
});
minusBtn.addEventListener('click',(e)=>{
  e.preventDefault();
  if(quantity>=2){
    quantity--;
    quantityValue.textContent=quantity;
    itemTotal.textContent= `$${(price * quantity.toFixed(2))}`;
    updateTotals();
    
  
  }
  else{
    cartItem.classList.add('slide-out');

    setTimeout(()=>{
       cartItem.remove();
    cartProduct=cartProduct.filter(item => item.id !==product.id);
     updateTotals();
    },300);
   
   
  }
    
})



  }

// pass json 
const initApp =()=>{
fetch('product.json')
.then
(response=>response.json())
.then

(data=>{
    productList = data;
    console.log(productList);
    showcarts();
})
}
initApp();