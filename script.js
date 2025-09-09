function contieneLetras(inputid) {
    const texto = inputid.value;
    // Busca letras o cualquier carácter que no sea: números, espacios, coma, punto, dos puntos
    const regex = /[^\d\s,.:]/;
    return regex.test(texto);
}

function contieneNumeros(inputid) {
    const texto = inputid.value;
    // Busca cualquier dígito (0-9)
    return /\d/.test(texto);
    
}

function manejarenter(event, inputId, labelId, diferenciaId, sectionId, alertavacioId) {
    if (event.key == 'Enter') {
        const section = document.getElementById(sectionId);
        const input = document.getElementById(inputId);
        const valornum = input.value.trim(); // Trim para eliminar espacios
        const valor = valornum.replace('.', ',');
        const label = document.getElementById(labelId);


        if (valor === ''){
            mostrarAlertaVacio(alertavacioId)
        }
        if (contieneLetras(input)) { // Pasar el objeto input, no el valor
            mostrarAlertaLetras('alerta-letras');
            input.value = '';
        } else if (contieneNumeros(input)) { // Pasar el objeto input, no el valor
            
            // Convertir el valor actual del label a segundos
            const valoranterior = numeroAsegundos(label.textContent) || 0;
            
            // Convertir el valor del input a segundos
            const valorInput = numeroAsegundos(valor) || 0;
            
            console.log('Valor anterior:', valoranterior, 'Valor nuevo:', valorInput); // Debug
            
            // Actualizar el label con el nuevo valor en formato tiempo
            label.textContent = formatoTiempo(valorInput);
            
            // Calcular la diferencia
            calculardiferencia(valoranterior, valorInput, diferenciaId);
            
            // Limpiar el input
            input.value = label.textContent
            
            // Mostrar el botón de guardar
            const botonGuardar = section.querySelector('.boton-guardar');
            botonGuardar.style.display = 'inline-block';
        }
    }
}

function manejarenterFMC(event, inputId, labelId, diferenciaId, sectionId, alertavacioId) {
    if (event.key == 'Enter') {
        const section = document.getElementById(sectionId);
        const input = document.getElementById(inputId);
        const valornum = input.value.trim(); // Trim para eliminar espacios
        const valor = valornum.replace(',', '.');
        const label = document.getElementById(labelId);

        if (valor === ''){
            mostrarAlertaVacio(alertavacioId)
        }
        if (contieneLetras(input)) { // Pasar el objeto input, no el valor
            mostrarAlertaLetras('alerta-letras');
            input.value = '';
        } else if (contieneNumeros(input)) { // Pasar el objeto input, no el valor

            // Convertir el valor actual del label a segundos
            const valoranterior = label.textContent || 0;
            
            // Convertir el valor del input a segundos
            const valornuevo = valor || 0;
            
            console.log('Valor anterior:', valornuevo, 'Valor nuevo:', valornuevo); // Debug
            
            
            // Actualizar el label con el nuevo valor en formato tiempo
            label.textContent = valor;
            
            // Calcular la diferencia
            const diferencia = valornuevo - valoranterior;
            const diferencialabel = document.getElementById(diferenciaId);

            console.log('Diferencia:', diferencia)
            
            // Mostrar la diferencia en formato tiempo
            diferencialabel.textContent = diferencia >= 0 ? '+' + diferencia.toFixed(1): diferencia.toFixed(1);
            diferencialabel.style.color = diferencia < 0 ? 'green' : 'red';
            
            // Limpiar el input
            input.value = label.textContent
            
            // Mostrar el botón de guardar
            const botonGuardar = section.querySelector('.boton-guardar');
            botonGuardar.style.display = 'inline-block';
        }
    }
}

// Función para convertir un número a formato de tiempo
function formatoTiempo(numero) {
    // Si el número es negativo, manejamos el valor absoluto y añadimos el signo después
    let esNegativo = numero < 0;
    numero = Math.abs(numero);
    
    // Calcular minutos, segundos y centésimas
    let minutos = Math.floor(numero / 60);
    let segundos = Math.floor(numero % 60);
    let centesimas = Math.round((numero % 1) * 100);
    
    // Asegurar que las centésimas estén entre 0 y 99
    if (centesimas >= 100) {
        segundos += Math.floor(centesimas / 100);
        centesimas = centesimas % 100;
    }
    
    let resultado = "";
    
    if (esNegativo) {
        resultado += "-";
    }
    
    if (minutos > 0) {
        resultado += minutos + ":" + 
                    (segundos < 10 ? "0" + segundos : segundos) + "," + 
                    (centesimas < 10 ? "0" + centesimas : centesimas);
    } else {
        resultado += segundos + "," + 
                    (centesimas < 10 ? "0" + centesimas : centesimas);
    }
    
    return resultado;
}

// Función para convertir número ingresado a segundos (interpretación correcta)
function numeroAsegundos(numeroStr) {
    // Si está vacío, devolver 0
    if (!numeroStr || numeroStr.trim() === '') return 0;
    
    // Verificar si ya es un formato de tiempo (contiene : o ,)
    const tieneFormatoTiempo = /[:,]/.test(numeroStr);
    
    if (tieneFormatoTiempo) {
        // Convertir formato de tiempo a segundos
        return formatoTiempoASegundos(numeroStr);
    } else {
        // Es un número simple - interpretar según cantidad de dígitos
        const num = parseFloat(numeroStr);
        
        if (num < 100) {
            return num / 100; // 2 → 0.02 (centésimas)
        } else if (num < 10000) {
            return num / 100; // 123 → 1.23, 1234 → 12.34 (segundos.centésimas)
        } else {
            // Para números de 5+ dígitos: 12345 → 1:23.45
            const minutos = Math.floor(num / 10000);
            const resto = num % 10000;
            const segundos = Math.floor(resto / 100);
            const centesimas = resto % 100;
            return minutos * 60 + segundos + centesimas / 100;
        }
    }
}

// Función para convertir formato de tiempo a segundos (CORREGIDA)
function formatoTiempoASegundos(tiempoStr) {
    // Si ya tiene el formato minutos:segundos,centésimas
    if (tiempoStr.includes(':')) {
        let partes = tiempoStr.split(':');
        let minutos = parseFloat(partes[0]) || 0;
        
        // La segunda parte puede tener coma o punto
        let segundosPart = partes[1].replace(',', '.');
        let segundosCompletos = parseFloat(segundosPart) || 0;
        
        return minutos * 60 + segundosCompletos;
    }
    
    // Si solo tiene segundos,centésimas (con coma)
    if (tiempoStr.includes(',')) {
        // Reemplazar coma por punto y convertir a número
        return parseFloat(tiempoStr.replace(',', '.')) || 0;
    }
    
    // Si solo tiene segundos.centésimas (con punto)
    return parseFloat(tiempoStr) || 0;
}

// El resto de las funciones se mantienen igual...



function calculardiferencia(valoranterior, valornuevo, diferenciaId) {
    const diferencia = valornuevo - valoranterior;
    const diferencialabel = document.getElementById(diferenciaId);

    console.log('Diferencia:', diferencia)
    
    // Mostrar la diferencia en formato tiempo
    diferencialabel.textContent = (diferencia >= 0 ? '+' : '') + formatoTiempo(diferencia);
    diferencialabel.style.color = diferencia < 0 ? 'green' : 'red';
}


function modificartiempo(inputId, labelId) {

    const input = document.getElementById(inputId);
    const label = document.getElementById(labelId);
    const estiloInput = window.getComputedStyle(input);

    if (estiloInput.display === 'none'){
        input.style.display = 'inline-block';
        input.value = label.textContent
        label.style.display = 'none';
        input.select();
    }
    else{
        label.style.display = 'inline-block';
        input.style.display = 'none';
    }
}

function modificartiempoMulti(inputCantidad, InputTiempo, labelCantidad, labelTiempo) {

    const input = document.getElementById(inputId);
    const label = document.getElementById(labelId);
    const estiloInput = window.getComputedStyle(input);

    if (estiloInput.display === 'none'){
        input.style.display = 'inline-block';
        input.value = label.textContent
        label.style.display = 'none';
        input.select();
    }
    else{
        label.style.display = 'inline-block';
        input.style.display = 'none';
    }
}

function mostrarmenu(sectionId){

    const section = document.getElementById(sectionId);
    const labelCantidad = section.querySelectorAll('.label-tipo');
    const labeltiempo = section.querySelectorAll('.label-tiempo');
    const botones = section.querySelectorAll('.boton-tipo');
    const modificarBtn = section.querySelector('.boton-modificar');
    const inputs = section.querySelectorAll('input[type="text"]');
    
    let botonesVisibles = false;

    if (botones.length > 0) {
        
        const estilo = window.getComputedStyle(botones[0]);

        botonesVisibles = estilo.display === 'block' || estilo.display === 'inline-block';
    }
    
    if (!botonesVisibles) {

        labelCantidad.forEach(label => {
            label.style.display = 'none';
        });
        
        botones.forEach(boton => {
            boton.style.display = 'inline-block';
        });
        
        section.querySelector('.boton-todos').style.display = 'inline-block';
        section.style.boxShadow = '0 8px 30px #464646b3';
        section.style.transform = 'translateY(-5px)'

        
        if (modificarBtn) {
            modificarBtn.textContent = 'Cancelar';
            modificarBtn.style.backgroundColor = '#800600ff';
            modificarBtn.style.boxShadow = '0 0 10px #800600ff';
        }

    } else {

        labelCantidad.forEach(label => {
            label.style.display = 'inline-block';
        });

        labeltiempo.forEach(label => {
            label.style.display = 'inline-block';
        });
        
        botones.forEach(boton => {
            boton.style.display = 'none';
        });

        inputs.forEach(input => {
            input.style.display = 'none';
        });

        section.style.boxShadow = 'none';
        section.style.transform = 'translateY(5px)'
        
        section.querySelector('.boton-todos').style.display = 'none';

        section.querySelector('.boton-guardar').style.display = 'none';
        
        if (modificarBtn) {
            modificarBtn.textContent = 'Modificar Tiempo';
            modificarBtn.style.backgroundColor = '#000011';
            modificarBtn.style.boxShadow = '0 0 10px #464646b3';
        }

    }
}

function mostrarmenuMulti(sectionId){

    const section = document.getElementById(sectionId);
    const modificarBtn = section.querySelector('.boton-modificar');
    const label1 = section.querySelector('.label-cantidad1');
    const input1 = section.querySelector('.input-cantidad1');

    if (modificarBtn.textContent === "Modificar tiempo") {

        label1.style.display = 'none';
        input1.style.display = 'inline-block';
        input1.value = label1.textContent;
        input1.select();

        section.style.boxShadow = '0 8px 30px #464646b3';
        section.style.transform = 'translateY(-5px)'
        
        if (modificarBtn) {
            modificarBtn.textContent = 'Cancelar';
            modificarBtn.style.backgroundColor = '#800600ff';
            modificarBtn.style.boxShadow = '0 0 10px #800600ff';
        }

    } else {

        const inputs = section.querySelectorAll('input');
        const labels = section.querySelectorAll('label');
    
        labels.forEach(label => {
            label.style.display = 'flex';
        });

        inputs.forEach(input => {
            input.style.display = 'none';
        });

        section.querySelector('.boton-guardar').style.display = 'none';
        section.style.boxShadow = 'none';
        section.style.transform = 'translateY(0)'
        
        if (modificarBtn) {
            modificarBtn.textContent = 'Modificar tiempo';
            modificarBtn.style.backgroundColor = '#000011';
            modificarBtn.style.boxShadow = '0 0 10px #464646b3';
        }

    }
}

function manejarenterMulti1(event, sectionId, alertavacioId) {
    if (event.key == 'Enter') {

        const section = document.getElementById(sectionId);
        const label1 = section.querySelector('.label-cantidad1');
        const label2 = section.querySelector('.label-cantidad2');
        const input1 = section.querySelector('.input-cantidad1');
        const input2 = section.querySelector('.input-cantidad2');
        const valornum = input1.value.trim(); // Trim para eliminar espacios
        const valor = valornum.replace('.', ',');

        if (valor === ''){
            mostrarAlertaVacio(alertavacioId)
        }
        if (contieneLetras(input1)) { 
            mostrarAlertaLetras('alerta-letras');
            input1.value = '';
        } else if (contieneNumeros(input1)) { 
            label1.style.display = 'inline-block';
            input1.style.display = 'none';
            label2.style.display = 'none';
            input2.style.display = 'inline-block';
            label1.textContent = input1.value
            input2.select();
        }
    }
}

function manejarenterMulti2(event, sectionId, alertavacioId, alertacantidadId) {
    if (event.key == 'Enter') {

        const section = document.getElementById(sectionId);
        const label2 = section.querySelector('.label-cantidad2');
        const input2 = section.querySelector('.input-cantidad2');
        const label3 = section.querySelector('.label-tiempo-multi');
        const input3 = section.querySelector('.input-cantidad3');
        const valornum = input2.value.trim(); // Trim para eliminar espacios
        const valor = valornum.replace('.', ',');

        if (valor === ''){
            mostrarAlertaVacio(alertavacioId)
        }
        if (contieneLetras(input2)) { 
            mostrarAlertaLetras('alerta-letras');
            input2.value = '';
        } else if (contieneNumeros(input2)) { 

            const label1 = section.querySelector('.label-cantidad1');
            const input1 = section.querySelector('.input-cantidad1');
            const labelporcentaje = section.querySelector('.label-porcentaje')
            const resueltos = parseFloat(input1.value || 0);
            const total = parseFloat(input2.value) || 0;

            console.log("Numero de Cubos resueltos: " + resueltos + ". Numero total de Cubos: " + total)

            if (resueltos > total){
                mostrarAlertaMulti(alertacantidadId)
            } else {
                const porcentaje = (resueltos / total) * 100;
                console.log(porcentaje)

                labelporcentaje.textContent = "%" + porcentaje.toFixed(1);
                labelporcentaje.style.color = 'yellow';

                label2.style.display = 'inline-block';
                input2.style.display = 'none';
                label3.style.display = 'none';
                input3.style.display = 'inline-block';
                label2.textContent = input2.value
                input3.select();
            }
        }
    }
}

function modificartodos(sectionId) {

    const section = document.getElementById(sectionId);
    const inputs = section.querySelectorAll('input[type="text"]');
    const labels = section.querySelectorAll('.label-tiempo');
    const botonTodos = section.querySelector('.boton-todos');
    

    let todosVisibles = true;
    
    inputs.forEach(input => {
        const estilo = window.getComputedStyle(input);
        if (estilo.display === 'none') {
            todosVisibles = false;
        }
    });
    
    if (todosVisibles) {

        inputs.forEach(input => {
            input.style.display = 'none';
        });

        labels.forEach(label => {
            label.style.display = 'inline-block';
        });

        botonTodos.textContent = 'Todos';

    } else {

        inputs.forEach((input, index) => {
            input.style.display = 'inline-block';
            const labelValue = labels[index].textContent;
            input.value = labelValue; 
        });

        labels.forEach(label => {
            label.style.display = 'none';
        });

        botonTodos.textContent = 'Ocultar';
    }
}

function mostrarAlertaGuardar(alertaId, textoalertaId) {
    const alerta = document.getElementById(alertaId);
    const texto = document.getElementById(textoalertaId);

    alerta.style.display = 'flex';
    void alerta.offsetWidth; 
    alerta.classList.add('mostrar');
    
    texto.style.display = 'inline-block';
    texto.style.color = '#00ff15fa';
    texto.style.margin = '18px 10px 20px auto';
    texto.style.fontSize = '13px';


    setTimeout(() => {
        alerta.classList.remove('mostrar');
        setTimeout(() => {
            alerta.classList.remove('mostrar');
        }, 500);
    }, 5000);
}

function mostrarAlertaLetras(alertaId){
    const alerta = document.getElementById(alertaId);

    alerta.style.display = 'flex';
    void alerta.offsetWidth; 
    alerta.classList.add('mostrar');
}

function mostrarAlertaMulti(alertaId){
    const alerta = document.getElementById(alertaId);

    alerta.style.display = 'flex';
    void alerta.offsetWidth; 
    alerta.classList.add('mostrar');
}

function mostrarAlertaVacio(alertaId){
    const alerta = document.getElementById(alertaId);

    alerta.style.display = 'flex';
    void alerta.offsetWidth; 
    alerta.classList.add('mostrar');

    setTimeout(() => {
        alerta.classList.remove('mostrar');
        setTimeout(() => {
            alerta.classList.remove('mostrar');
        }, 500);
    }, 5000);
}


function closeCustomAlert(alertaId) {
    const alerta = document.getElementById(alertaId);
    alerta.classList.remove('mostrar');
    
    setTimeout(() => {
        alerta.style.display = 'none';
    }, 500);
}

document.getElementById('alerta-letras').addEventListener('click', function(e) {
    if (e.target === this) {
        closeCustomAlert('alerta-letras');
    }
});

function guardar(sectionId, alertaId, textoAlertaId) {
    const section = document.getElementById(sectionId);
    const inputs = section.querySelectorAll('input[type="text"]');
    const botones = section.querySelectorAll('.boton-tipo');
    const labelCantidad = section.querySelectorAll('.label-tipo');
    const labeltiempo = section.querySelectorAll('.label-tiempo');

    botones.forEach(boton => {
        boton.style.display = 'none';
    });
    labelCantidad.forEach(label => {
        label.style.display = 'inline-block';
    });
    labeltiempo.forEach(label => {
        label.style.display = 'inline-block';
    });
    inputs.forEach(input => {
        input.style.display = 'none';
    });

    // Resetear botones de la sección
    section.querySelector('.boton-todos').style.display = 'none';
    section.querySelector('.boton-todos').textContent = 'Todos';
    section.querySelector('.boton-guardar').style.display = 'none';
    section.querySelector('.boton-modificar').textContent = 'Modificar tiempo';
    section.querySelector('.boton-modificar').style.backgroundColor = '#000011';
    section.querySelector('.boton-modificar').style.boxShadow = '0 0 10px #464646b3';
    section.querySelector('.label-tiempo').style.display = 'inline-block';

    mostrarAlertaGuardar(alertaId, textoAlertaId);
}


function guardarMulti(sectionId, alertaId, textoAlertaId) {

    const section = document.getElementById(sectionId)        
    const inputs = section.querySelectorAll('input');
    const labels = section.querySelectorAll('label');
    
    labels.forEach(label => {
        label.style.display = 'flex';
    });

    inputs.forEach(input => {
        input.style.display = 'none';
    });

    section.querySelector('.boton-guardar').style.display = 'none';
        
    if (modificarBtn) {
        modificarBtn.textContent = 'Modificar tiempo';
        modificarBtn.style.backgroundColor = '#000011';
        modificarBtn.style.boxShadow = '0 0 10px #464646b3';
    }

    mostrarAlertaGuardar(alertaId, textoAlertaId);

}

function menucategorias(categoriaid) {

    const categorias = document.getElementById(categoriaid);

    if (categorias.style.display === 'none') {
        categorias.style.display = 'inline-block';
        document.getElementById('boton-categorias').textContent = 'Guardar Categorias';
    } else {
        categorias.style.display = 'none';
        document.getElementById('boton-categorias').textContent = 'Mostrar/Ocultar Categoria';
    }

    // Desplazar al fondo de la página después de cambiar la visibilidad
    setTimeout(() => {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth' // Desplazamiento suave
        });
    }, 100); // Pequeño retraso para asegurar que el DOM se actualice
}

function modcategoria(categoriaid, botonId, estadoid) {
    const categoria = document.getElementById(categoriaid);
    const boton = document.getElementById(botonId);
    const estado = document.getElementById(estadoid);

    // Desplazar al fondo de la página después de cambiar la visibilidad
    setTimeout(() => {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth' // Desplazamiento suave
        });
    }, 100); // Pequeño retraso para asegurar que el DOM se actualice

    if(categoria.style.display === 'block'){
        categoria.style.display = 'none';
        estado.textContent = 'X';
        boton.style.color = '#ff0000ff';
        boton.style.boxShadow = '0 0 10px #460000ff';
    } else {
        categoria.style.display = 'block';
        estado.textContent = '✔';
        boton.style.color = '#00ff15ff';
        boton.style.boxShadow = '0 0 10px #004603';
    }
}

document.getElementById('applyColorbody').addEventListener('click', () => {

    const barra = document.getElementById('container-header-edicion');
    const color = document.getElementById('input-bodyColor').value;

    barra.style.backgroundColor = color;
    document.body.style.backgroundColor = color;
});

document.getElementById('applyColorsections').addEventListener('click', () => {

    const section = document.getElementById('secciones')
    const sections = section.querySelectorAll('.section')
    const botonmodificar = section.querySelectorAll('.boton-modificar')

    const estados = document.getElementById('menu-categorias')
    const botonestado = estados.querySelectorAll('.categoria')

    const botoncategoria = document.getElementById('boton-categorias')

    const color = document.getElementById('input-sectionsColor').value;
    
    sections.forEach(sec => {
        sec.style.backgroundColor = color;
    });

    botonestado.forEach(estado => {
        estado.style.backgroundColor = color;
    });

    botonmodificar.forEach(botonmod => {
        botonmod.style.boxShadow = color;
    });

    botoncategoria.style.backgroundColor = color;
});

document.getElementById('applyColorbotonmod').addEventListener('click', () => {

    const section = document.getElementById('secciones')
    const botonmodificar = section.querySelectorAll('.boton-modificar')

    const color = document.getElementById('input-botonmodColor').value;

    botonmodificar.forEach(botonmod => {
        botonmod.style.backgroundColor = color;
    });
    
});

document.getElementById('applyColorfuente').addEventListener('click', () => {
    
    const section = document.getElementById('secciones')
    const labels = section.querySelectorAll('.label-tipo')
    const botonmod = section.querySelectorAll('.boton-modificar')
    const botonestado = document.getElementById('boton-categorias')

    const color = document.getElementById('input-fuenteColor').value;

    labels.forEach(label => {
        label.style.color = color;
    });

    botonmod.forEach(boton => {
        boton.style.color = color;
    });

    section.style.color = color;

    botonestado.style.color = color;
    
    document.body.style.color = color;

});

document.getElementById('logo-editar').addEventListener('click', () => {

    const barra = document.getElementById('container-header-edicion');

    barra.classList.add('mostrar');

});

document.getElementById('cerrar-edicion').addEventListener('click', () => {

    const barra = document.getElementById('container-header-edicion');

    barra.classList.remove('mostrar');
    
});

document.getElementById('applyColorsombras').addEventListener('click', () => {

    const section = document.getElementById('secciones')
    const sections = section.querySelectorAll('.section')
    const botonmodificar = section.querySelectorAll('.boton-modificar')
    const botonestado = document.getElementById('boton-categorias')
    const menucolores = document.getElementById('container-header-edicion')

    const color = document.getElementById('input-sombrasColor').value;
    
    sections.forEach(sec => {
        sec.style.boxShadow = `0 0 10px ${color}`;
    });

    botonmodificar.forEach(botonmod => {
        botonmod.style.boxShadow = `0 0 10px ${color}`;
    });

    botonestado.style.boxShadow = `0 0 10px ${color}`;

    menucolores.style.boxShadow = `0 0 10px ${color}`;
});




