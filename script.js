//ingresamos las variables que usaremos
const primerDiv = document.querySelector(".sesion")
const iniciarSesion = document.querySelector(".existe")//boton para iniciar sesion si ya existe la cuenta
const crearCuenta = document.querySelector(".no-existe")//boton para crear una cuenta si no se tiene una
const formIniciarSesion = document.querySelector(".form-existe")//formulario si ya tiene cuenta
const formCrearCuenta = document.querySelector(".form-nuevo")//formulario si no tiene cuenta
const inputUsuarioExiste = document.querySelector("#usuario-existe")//input de usuario
const inputContraseñaExiste = document.querySelector("#contr-existe")//input de contraseña
const botonIniciarSesion = document.querySelector(".login-existe")//creamos el boton para logease
const inputCrearUsuario = document.querySelector("#usuario-nuevo")//input de usuario
const inputCrearContraseña = document.querySelector("#contr-nuevo")//input de constaseña
const inputConfirmarContraseña = document.querySelector("#confir-contr")//input confirmar contraseña
const botonCrearLogin = document.querySelector(".registro")//boton para crear cuenta
const botonSiTenia = document.querySelector(".si-tiene")//boton en caso de que en el menu de crear cuenta si tenia cuenta
const botonNoTenia = document.querySelector(".no-tiene")//boton en caso de que en el menu iniciar sesion no tenia cuenta
const mensajeUsuarioLogin = document.querySelector(".mensaje-usuario-login")//mensaje si el usuario no coincide
const mensajeContraseñaLogin = document.querySelector(".mensaje-contraseña-login")//mensaje si la contraseña es incorrecta
const mensajeUsuario = document.querySelector(".mensaje-usuario")//mensaje si el usuario existe
const advCaracteres = document.querySelector(".adv-caract")
const advCoincidencia = document.querySelector(".adv-coincid")
const formEntro = document.querySelector(".entro")
const divControl = document.querySelector(".manipular")
//ocultamos los forms
formIniciarSesion.classList.add("oculto")
formCrearCuenta.classList.add("oculto")
mensajeUsuarioLogin.classList.add("oculto")
mensajeContraseñaLogin.classList.add("oculto")
mensajeUsuario.classList.add("oculto")
advCaracteres.classList.add("oculto")
advCoincidencia.classList.add("oculto")
formEntro.classList.add("oculto")
//nos encargamos de mostrar los menus dependiendo de la opcion
iniciarSesion.addEventListener("click", (t) => {
    t.preventDefault()//prevenDefault() para que no se recargue la pagina
    formIniciarSesion.classList.remove("oculto")//le quitamos oculto al que eligio
    primerDiv.classList.add("oculto")//ocultamos el menu de inicio
})//hacemos lo mismo con crearCuenta
crearCuenta.addEventListener("click", (t) => {
    t.preventDefault()
    formCrearCuenta.classList.remove("oculto")
    primerDiv.classList.add("oculto")
})
//creamos una function para evaluar los campos
const evaluarCampos = (...inputs) => {//le colocamos los 3 puntos para que evalue cada parametro que se le coloque
    inputs.forEach(input => {//para cada input que tenga en los parametros
        if (input.value === "") {//si esta vcio
            input.classList.add("no-cumple")//le colocara la clase no cumple
            setTimeout(() => {
                input.classList.remove("no-cumple")//al pasar 3 segundos se la quitara
            }, 3000);
        }
    })
}
//creamos una funcion para tener diferentes mensajes de entrada
const saludoRandom = () => {
    const saludos = [//lista de saludos
        "¿Qué tal?",
        "Buenos días",
        "Buenas tardes",
        "¡Qué bueno verte!",
        "¿Qué deseas hacer hoy?",
        "¿En qué puedo ayudarte hoy?"
    ]
    return saludos[Math.floor(Math.random() * saludos.length)]//esto eligira un saludo random
}
//hacemos una funcion para el escenario final
const mostrarBienvenida = (usuario) => {//ingresamos el nombre del usuario
    formEntro.classList.remove("oculto")//mostramos el form
    const bienvenida = document.createElement("h2")//creamos un mensaje de bienvenida
    bienvenida.textContent = `Bienvenido ${usuario}`//le añadimos el usuario
    bienvenida.classList.add("bienvenida")//le damos la clase bienvenida
    const mensajeEntrada = document.createElement("p")//creamos un p
    mensajeEntrada.textContent = saludoRandom()//le damos el saludo random
    mensajeEntrada.classList.add("mensaje-de-entrada")//le damos una clase
    const botonCerrarSesion = document.createElement("button")//creamos un boton para cerrar sesion
    botonCerrarSesion.textContent = "Cerrar Sesion"//el texto
    botonCerrarSesion.classList.add("boton-cerrar")//la clase
    divControl.replaceChildren(//evitamos que se guarden y se dupliquen
        bienvenida,
        mensajeEntrada,
        botonCerrarSesion
    )
    botonCerrarSesion.addEventListener("click", (t) => {
        t.preventDefault()
        formEntro.classList.add("oculto")//que oculte el form
        primerDiv.classList.remove("oculto")//que muestre el inicio de sesion del comienzo
    })
}
//comenzamos a intentar con crear cuenta
botonCrearLogin.addEventListener("click", (t) => {
    t.preventDefault()//usamos preventDefault() para que no se recargue
    //primero si no ingreso ningun dato en los campos
    evaluarCampos(inputCrearUsuario, inputCrearContraseña, inputConfirmarContraseña)//evaluara todos los campos
    if (inputCrearUsuario.value !== "" && inputCrearContraseña.value !== "" && inputConfirmarContraseña.value !== "") {
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || []//preparamos una lista de usuarios para el localstorage
        const usuarioExiste = usuarios.find(u => u.usuario === inputCrearUsuario.value)//si ya existe un usuario con ese usuario es true, si no undefined que se toma como false
        if (usuarioExiste) {//si existe
            mensajeUsuario.classList.remove("oculto")//muestra un mensaje por unos segundos
            setTimeout(() => {
                mensajeUsuario.classList.add("oculto")
            }, 3000)
        } else {//si no existe el usuario
            if (inputCrearContraseña.value !== inputConfirmarContraseña.value) {//si las contraseñas no coinciden
                advCoincidencia.classList.remove("oculto")//muestra un mensaje por unos segundos
                setTimeout(() => {
                    advCoincidencia.classList.add("oculto")
                }, 3000)
            } else {//si todo esta bien crea al usuario
                if (inputCrearContraseña.value.length >= 8) {//comprobamos si la contraseña tiene mas de 8 caracteres o igual
                    usuarios.push({ usuario: inputCrearUsuario.value, password: inputCrearContraseña.value })//crea al usuario en el localstorage
                    localStorage.setItem("usuarios", JSON.stringify(usuarios))//lo vuelve string para almacenarlo
                    formCrearCuenta.classList.add("oculto")//cierra el login
                    mostrarBienvenida(inputCrearUsuario.value)//llamamos la funcion
                    inputCrearUsuario.value = ""//borramos los datos de los campos
                    inputCrearContraseña.value = ""
                    inputConfirmarContraseña.value = ""
                } else {
                    advCaracteres.classList.remove("oculto")//si no mostramos que debe tener mas de 8 caracteres o igual durante 3 segundos
                    setTimeout(() => {
                        advCaracteres.classList.add("oculto")
                    }, 3000)
                }
            }
        }
    }
})
//luego con el boton de inicio sesion
botonIniciarSesion.addEventListener("click", (t) => {
    t.preventDefault()//usamos preventDefault() para que no se recargue
    evaluarCampos(inputUsuarioExiste, inputContraseñaExiste)//evaluara todos los campos
    if (inputUsuarioExiste.value !== "" && inputContraseñaExiste.value !== "") {
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || []//llamoamos a usuarios
        const usuarioExiste = usuarios.find(u => u.usuario === inputUsuarioExiste.value)//comprobamos si el usuario existe
        if (usuarioExiste) {//si existe
            // verifica la contraseña del usuario encontrado viendo si es igual a la que coloco en el input
            if (usuarioExiste.password === inputContraseñaExiste.value) {//comprobamos si coinciden las contraseñas
                formIniciarSesion.classList.add("oculto")//ocultamos el interfaz
                mostrarBienvenida(inputUsuarioExiste.value)//llamamos a la funcion de bienvenida
                inputUsuarioExiste.value = ""//borramos los datos de los campos
                inputContraseñaExiste.value = ""
            }
        } else {//si no coinciden las contraseñas daran un mensaje de contraseña incorrecta
            mensajeUsuarioLogin.classList.remove("oculto")
            setTimeout(() => {
                mensajeUsuarioLogin.classList.add("oculto")
            }, 3000)
        }
    }
})
//en caso de que quiera cambiar de menu cuando se metio en otro
botonSiTenia.addEventListener("click", (t) => {//si esta en el menu de crear cuenta pero quiere ir a login
    t.preventDefault()
    formIniciarSesion.classList.remove("oculto")
    formCrearCuenta.classList.add("oculto")
    inputCrearUsuario.value = ""//borrara el valor de los campos
    inputCrearContraseña.value = ""
    inputConfirmarContraseña.value = ""
})
botonNoTenia.addEventListener("click", (t) => {//en el caso de que no tenia y estaba en el menu de login
    t.preventDefault()
    formIniciarSesion.classList.add("oculto")
    formCrearCuenta.classList.remove("oculto")
    inputContraseñaExiste.value = ""//borrara el valor de los campos
    inputUsuarioExiste.value = ""
})