// ===============================
// Amigo Secreto - Lógica en JS
// ===============================

// 1. Crear un array para almacenar los nombres de amigos secretos
let amigos = []; 

// 2. Función para agregar amigos secretos
function agregarAmigo() {
    // a. Capturar el valor del campo de entrada
    let input = document.getElementById("amigo");
    let nombre = input.value.trim(); // .trim() elimina espacios en blanco al inicio y fin

    // b. Validar la entrada si es vacio 
    if (nombre === "") {
        alert("Inserte un nombre, por favor.");
        return; // detenemos la función si está vacío el valor
    }

    //  Evita nombres duplicados
    if (amigos.includes(nombre)) {
        alert("Este nombre ya fue agregado, por favor digite otro.");
        input.value = ""; // limpiar el campo
        return;
    }


    // c. Actualizamos el array de amigos
    amigos.push(nombre);

    // d. Limpiamos el campo de entrada
    input.value = "";

    // Actualizamos la lista visual, funcion abajo
    actualizarLista();
}

// 3. Función para actualizar la lista de amigos
function actualizarLista() {
    // a. Obtener el elemento de la lista
    let lista = document.getElementById("listaAmigos");

    // b. Limpiar la lista existente
    lista.innerHTML = "";

    // c. Iterar sobre el arreglo
    for (let i = 0; i < amigos.length; i++) {
        // d. Agregar elementos a la lista
        let li = document.createElement("li");
        li.textContent = amigos[i]; // asignamos el texto del amigo
        lista.appendChild(li);      // añadimos el <li> al <ul>
    }
}

// 4. Función para sortear un amigo
function sortearAmigo() {
    // a. Validar que haya amigos disponibles
    if (amigos.length === 0) {
        alert("Tiene que ingresar los amigos secretos para poder sortear.");
        return;
    }

    // b. Generar un índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // c. Obtener el nombre sorteado
    let amigoSorteado = amigos[indiceAleatorio];

    // d. Mostrar el resultado
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li> El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}
