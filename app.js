document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById('caso-select');
    const contexto = document.getElementById('contexto');
    const decision = document.getElementById('decision');
    const datos = document.getElementById('datos');
    const restricciones = document.getElementById('restricciones');
    const salida = document.getElementById('prompt-salida');
    const btnGenerar = document.getElementById('btn-generar');
    const btnCopiar = document.getElementById('btn-copiar');

    let datosCasos = {};

    // Cargar casos desde JSON
    fetch('data/ejemplos.json')
        .then(res => res.json())
        .then(data => datosCasos = data)
        .catch(err => console.error("Error cargando JSON. Verifica que uses un servidor web (GitHub Pages):", err));

    // Autocompletar al seleccionar
    select.addEventListener('change', (e) => {
        const id = e.target.value;
        if (id && datosCasos[id]) {
            contexto.value = datosCasos[id].contexto;
            decision.value = datosCasos[id].decision;
            datos.value = datosCasos[id].datos;
            restricciones.value = datosCasos[id].restricciones;
        } else {
            contexto.value = ''; decision.value = ''; datos.value = ''; restricciones.value = '';
        }
        salida.textContent = "Selecciona un caso y genera el prompt...";
        btnCopiar.disabled = true;
    });

    // Generar Prompt Final
    btnGenerar.addEventListener('click', () => {
        if (!contexto.value || !decision.value) {
            alert("Faltan campos esenciales por rellenar.");
            return;
        }
        const promptFinal = PromptEngine.generarPrompt(
            select.value, contexto.value, decision.value, datos.value, restricciones.value
        );
        salida.textContent = promptFinal;
        btnCopiar.disabled = false;
    });

    // Copiar al portapapeles
    btnCopiar.addEventListener('click', () => {
        navigator.clipboard.writeText(salida.textContent).then(() => {
            alert("¡Prompt copiado al portapapeles!");
        });
    });
});