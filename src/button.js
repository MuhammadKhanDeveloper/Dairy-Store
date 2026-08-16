 const carts=document.querySelectorAll('.cart');
 const counts=document.querySelectorAll('.count');
// // let cartTotal=0;


carts.forEach((e, index)=>{
const minus = e.querySelector(".minus");
const value =e.querySelector(".value");
const plus = e.querySelector(".plus");
const add = e.querySelector('.add');
 const count = counts[index];
count.style.display = 'none';
let i=0;
plus.addEventListener("click",()=>{
   console.log("hello");
     if(i<17){
        i++;
  value.innerText = i;
  console.log("heelo")

    }
})
minus.addEventListener("click", ()=>{
    if(i>=1){
        i--;
  value.innerText = i;
  console.log("heelo")
    }
});
add.addEventListener('click',()=>{
   let cartTotal = parseInt(count.innerText) || 0;
counts.innerText='0';
  count.style.display = 'block';
  cartTotal+=i;

  count.innerText= cartTotal;
  i=0;
   value.innerText = i;
});
});



