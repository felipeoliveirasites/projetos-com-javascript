let msgCokies =  document.getElementById("cookies-msg")

const cookies_btn_button = document.getElementById("cookies-btn-button")

function aceito(){
    localStorage.lgpd = "sim"
    msgCokies.classList.remove('mostrar')
    console.log("teste")
}

 cookies_btn_button.addEventListener("click", aceito)

 if(localStorage.lgpd == "sim"){
    msgCokies.classList.remove('mostrar')
 }else{
    msgCokies.classList.add('mostrar')
 }