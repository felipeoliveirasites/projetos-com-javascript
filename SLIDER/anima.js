const menuMobile = document.getElementById("menu-mobile")
const btnMenu = document.getElementById("btn-menu")


btnMenu.addEventListener("click", (e)=>{

})

btnMenu.addEventListener("click", animarMenu)
menuMobile.addEventListener("click", animarMenu)

function animarMenu(){
    menuMobile.classList.toggle('abrir')
    btnMenu.classList.toggle('ativar')
}