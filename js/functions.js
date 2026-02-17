
//Eliminar del carrito
function activaDeleteProd(){
  const cartProducts=document.querySelector(".cart__products");
   cartProducts.addEventListener("click", (e) => {
  const deleteBtn =e.target.closest('.cart__delete');
  if(!deleteBtn) return;
  const item1=deleteBtn.parentElement;
  item1.remove();
  const totalDivCart=contarElementosEnSeccion("sectioncart","product");
    console.log(totalDivCart);
     badge.innerText=totalDivCart;
});
}
activaDeleteProd();


//animar el carrito de compras
const header=document.querySelector("header");//seleccionamos el header
const cartIcon=header.lastElementChild;//seleccionamos el ultimo elemento del header
const cart=document.querySelector(".cart");

cartIcon.addEventListener("click",() =>{ //hacemos que responda al clic
  
    cart.classList.toggle("show");
});

// resaltar producto

const product=document.querySelectorAll(".products__img");
product.forEach(element => {
  element.addEventListener("mouseenter", () =>{
   element.style.opacity=.5;
  });
  element.addEventListener("mouseleave", () =>{
    element.style.opacity=1;
  });
});

//modificar color del botón comprar con toggle
const elemButton=document.getElementById("btnbuy");
elemButton.addEventListener("click", () => {
elemButton.classList.toggle("toggle");
})


//animar el menú
//definir variables
const openMenu=document.getElementById("openmenu");
const closeMenu=document.getElementById("closemenu");
const sideBar=document.getElementById("sidebar");
// opacar al seleccionar el menú
const overlay=document.getElementById("overlay");
openMenu.addEventListener("click", () => {
    sideBar.classList.toggle("active");
    overlay.classList.toggle("active");
});
closeMenu.addEventListener("click",() => {
    sideBar.classList.toggle("active");
     overlay.classList.toggle("active");
});



//prueba de conteo
function contarElementosEnSeccion(sectioncart, selctproduct) {
    // Busca la sección por ID
    const seccion = document.getElementById(sectioncart);
  
    if (seccion) {
        // Busca elementos por el id
        const elementos = seccion.querySelectorAll(`#${selctproduct}`);
        return elementos.length; // Devuelve la cantidad
    } else {
        console.error("Sección no encontrada");
        return 0;
    }
}

//primera vez al cargar la página
const totalDivs = contarElementosEnSeccion('sectioncart', 'product');
console.log(totalDivs);

//crear span para badge
const countspan= document.getElementById("cartbadge");
const badge= document.createElement("span");
badge.classList.add("cartbadge");
badge.innerText=totalDivs; //valor inicial
countspan.appendChild(badge);


//Eliminar elementos al dar click al bote de basura
/*const iconRemuve=document.querySelectorAll(".cart__delete");

iconRemuve.forEach(elem => {
    elem.addEventListener("click",() => {
        const elemParent=elem.parentElement;
        elemParent.remove();
        const totalDivCart=contarElementosEnSeccion("sectioncart","product");
        console.log(totalDivCart);
        badge.innerText=totalDivCart;
    })
});*/

//Agregar productos al carrito



document.addEventListener("click", (e) =>{
    const btnAddproducts=e.target.closest(".products__add");
    if(!btnAddproducts) return;
    console.log("click");
    const productAdd=e.target.closest(".products__item");
    const prodName=productAdd.querySelector(".products__description").textContent;
    const prodPrice=productAdd.querySelector(".products__price").textContent;
    const prodImage=productAdd.querySelector(".products__img").src;
  
    insertCart(prodName,prodPrice,prodImage);
});
function insertCart(prodName,prodPrice,prodImage){
   
    const car=document.querySelector(".cart__products");
    car.classList.add("show");
    const cartItem=document.createElement("div");
    cartItem.id=("product");
    cartItem.classList.add("cart__item");
  
  
    cartItem.innerHTML=`
       
        <img src="${prodImage}"  class="cart__img">
        <p class="cart__info">${prodPrice}</p>
        <p class="cart__info">${prodName}</p>
        <i class="cart__delete"><img src="img/Eliminar.jpg"  alt="icono quitar" class="cart__delete-icon"></i>
        
        `;

car.appendChild(cartItem);// lo agrega como último elemento
const totalDivCart=contarElementosEnSeccion("sectioncart","product");
 console.log(totalDivCart);
badge.innerText=totalDivCart;

//car.prepend(cartItem);//lo agrega como primer elemento

}