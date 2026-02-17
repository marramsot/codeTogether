//-----Atributes
const logo=document.querySelector(".logo");
//logo.setAttribute("src","img/chamarra.jpg");
console.log(logo.getAttribute("src"));
console.log(logo.hasAttribute("src"));//regresa un valor booleano sirve para validar cosas
if(logo.hasAttribute("src")){
   // alert("tiene src")
}
//logo.removeAttribute("src");
//---CSS Clases
//Seleccionar de acuerdo a la posición
//es facil navegar cuando no tenemos clases
const parent= document.querySelector(".products__item");
const parent2=parent.firstElementChild;
const price=parent.lastElementChild;
console.log(price);
//agrega una clase
price.classList.add("red");
//remplasar clase
price.classList.replace("red","blue");
//eliminar clases
price.classList.remove("blue");

//--Modificar Texto dentro de nuestro html
//cuando el elemento nos devuelve colecciones (array) hay que ingresar al array para obtener los datos
const button=document.getElementsByTagName("button");
console.log(button[0].innerText);
//modificar
button[0].innerText="BUY";
//Modificar Style 
console.log(button[0].style);
button[0].style.backgroundColor="green";


//---Eventos (addEVentListener)
//EventTarget.applyEventTarget.addEventListener(hola,function);
/*button[0].addEventListener('click',() => {
    console.log("Gracias por tu compra");
})*/
const elemButton=button[0];
elemButton.addEventListener('click', () => {
    //toggle salto de clases
    elemButton.classList.toggle("toggle");
   // elemButton.style.backgroundColor="black";
})
//Eliminar elementos al dar click al bote de basura
const iconRemuve=document.querySelectorAll(".cart__delete");
console.log(iconRemuve);
iconRemuve.forEach(elem => {
    elem.addEventListener("click",() => {
        const elemParent=elem.parentElement;
        elemParent.remove();
    })
});
//animar el carrito de comptas
const header=document.querySelector("header");//seleccionamos el header
const cartIcon=header.lastElementChild;//seleccionamos el ultimo elemento del header
const cart=document.querySelector(".cart");
cartIcon.addEventListener("click",() =>{ //hacemos que responda al clic
    cart.classList.toggle("show");
});
//animar el menú

const menuIcon=header.firstElementChild;
//console.log(menuIcon);
const menu=document.querySelector(".menu");//debo crear lo que va a hacer el menu
menuIcon.addEventListener("click", () => {
//aca mostrar lo del menu
});
const product=document.querySelectorAll(".products__img");
product.forEach(element => {
  element.addEventListener("mouseenter", () =>{
   element.style.opacity=.5;
  });
  element.addEventListener("mouseleave", () =>{
    element.style.opacity=1;
  });
});
/*product.addEventListener("mouseenter", () =>{
    console.log("hola");
    product.style.opacity=.5;
});

product.addEventListener("mouseleave", () =>{
    product.style.opacity=1;
});*/



const openMenu=document.getElementById("openmenu");
const closeMenu=document.getElementById("closemenu");
const sideBar=document.getElementById("sidebar");
//Función para abrir y cerar
const toggleSidebar= () => {
    sideBar.classList.toggle("active");
}
openMenu.addEventListener("click",toggleSidebar);
closeMenu.addEventListener("click",toggleSidebar);