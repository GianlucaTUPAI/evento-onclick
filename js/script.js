const botonIC = document.querySelector('.btnIC');

botonIC.addEventListener('click', ()=>{
    if(botonIC.innerHTML==='Iniciar Sesión'){
        botonIC.innerHTML = 'Cerrar Sesión'
    }else{
        botonIC.innerHTML = 'Iniciar Sesión'
    }
})
//
const defiAdd = document.querySelector('.btn-add');

defiAdd.addEventListener("click", function(){
    this.style.display= "none"
})
//
const MGusta = document.querySelector('.mg1');

MGusta.addEventListener("click", function(){
    alert("¡Te gustan los Gatos Atigrados!")
})
//
let likeButtons = document.getElementsByClassName("btns");

// Recorrer cada botón usando un bucle
for (let i = 0; i < likeButtons.length; i++) {
    // Agregar un evento de clic a cada botón
    likeButtons[i].onclick = function() {
        // Obtener el número actual de likes y convertirlo a un número
        var texto = this.innerHTML; // Obtener el texto del botón
        var partes = texto.split(" "); // Separar el texto en partes
        var count = parseInt(partes[0]); // Tomar el primer número
        count = count + 1; // Aumentar el conteo en 1
        this.innerHTML = count + " Me gusta";
    }
}





