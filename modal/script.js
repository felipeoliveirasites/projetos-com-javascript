 const modal = document.getElementById("janela-modal")
 const btn_modal = document.getElementById("btn_modal")

btn_modal.addEventListener("click", (e)=>{
    /*  modal.style.display = "flex"; */
     modal.classList.add('abrir')
})

modal.addEventListener("click" , (e)=> {
    if(e.target.id == "fechar-modal" || e.target.id == "janela-modal"){
        modal.classList.remove("abrir")
}
}
)
/* function abrirModal(){
   
   
    modal.classList.add('abrir')
} */

/* function fecharModal(){
     const modal = document.getElementById("janela-modal")
    modal.classList.remove("abrir")
} */