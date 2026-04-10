const formulario = document.getElementById('registro');
const inputUsuario = document.getElementById('usuario');
const inputPassword = document.getElementById('password');
const inputEdad = document.getElementById('edad');
const inputCheck = document.getElementById('condiciones');


function validarUsuario() {
    const valor = inputUsuario.value.trim();
    const errorDiv = document.getElementById('error_usuario');
    if (valor.length < 5) {
        errorDiv.innerText = "Usuario muy corto";
        inputUsuario.classList.add('input_error');
        inputUsuario.classList.remove('input_valido');
        return false;
    } else {
        errorDiv.innerText = "";
        inputUsuario.classList.remove('input_error');
        inputUsuario.classList.add('input_valido');
        return true;
    }
}

function validarPassword() {
    const valor = inputPassword.value;
    const errorDiv = document.getElementById('error_password');
   
    let tieneMayusculas=false;
    let tieneMinisculas=false;
    let tieneNumero=false;
    let tieneSimbolo=false;

    const simbolosRaros="!@#$%&*()_+-=[]{}|;:,.><?";

    for (let i = 0; i < valor.length; i++) {
        let caracter = valor[i];

        if ("0123456789".includes(caracter)) {
            tieneNumero=true;
        }
        else if(simbolosRaros.includes(caracter)){
            tieneSimbolo=true;
        }
        else{
            if(caracter===caracter.toUpperCase()){
                tieneMayusculas=true;
            }
            if(caracter===caracter.toLowerCase()){
                tieneMinisculas=true;
            }
        }
    }
    const longitudOk = valor.length>= 8;
    if(tieneMayusculas && tieneMinisculas && tieneNumero && tieneSimbolo &&longitudOk){
        errorDiv.innerText="";

        inputPassword.classList.remove('input_error');
        inputPassword.classList.add('input_valido');
        return true;
    }
    else{
        errorDiv.innerText ="Usa: Mayúsculas, minusculas, números, símbolos y 8+ caracteres";
        inputPassword.classList.add('input_error');
        inputPassword.classList.remove('input_valido');
        return false;
    }
}

function validarEdad() {
    const valor = inputEdad.value;
    const errorDiv = document.getElementById('error_edad');
    if (valor === "" || valor < 18 || valor > 100) {
        errorDiv.innerText = "Edad no válida (18+).";
        inputEdad.classList.add('input_error');
        inputEdad.classList.remove('input_valido');
        return false;
    } else {
        errorDiv.innerText = "";
        inputEdad.classList.remove('input_error');
        inputEdad.classList.add('input_valido');
        return true;
    }
}

function validarCheck() {
    const estaMarcado = inputCheck.checked;
    const errorDiv = document.getElementById('error_check');
    if (!estaMarcado) {
        errorDiv.innerText = "Debes aceptar para continuar";
        return false;
    } else {
        errorDiv.innerText = "";
        return true;
    }
}


inputUsuario.addEventListener('input', validarUsuario);
inputPassword.addEventListener('input', validarPassword);
inputEdad.addEventListener('input', validarEdad);
inputCheck.addEventListener('change', validarCheck);

formulario.addEventListener('submit', function(e) {
    e.preventDefault();


    const esUsuarioValido = validarUsuario();
    const esPassValido = validarPassword();
    const esEdadValida = validarEdad();
    const esCheckValido = validarCheck();

    if (esUsuarioValido && esPassValido && esEdadValida && esCheckValido) {
        alert("¡Excelente! Formulario listo para procesar.");
       
    } else {
        console.log("Aún hay errores en el formulario.");
    }
});