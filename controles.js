document.addEventListener('DOMContentLoaded', () => {
    const IC = document.getElementById('IC');
    const IS = document.getElementById('IS'); 
    const btn = document.getElementById('btn');
    const lista = document.getElementById('lista');

// FUNCION ASINCRONICA COMIENZA 
    async function buscar(n, e) {// COMIENZA LA FUNCION AHORA CON DOS PARAMETROS
       
        const url = `https://rickandmortyapi.com/api/character/?name=${n.toLowerCase()}`;
        
        try { // REVISA LOS ERRORES MIENTRAS SE REALIZA LA BUSQUEDA
            const res = await fetch(url);
            if (!res.ok) throw new Error();
        // EN EL PROCESO DE REVISAR EL EROOR 
            const data = await res.json(); // ESPERA UN RESULTADO QUE SE GUARDA EN LA VARIABLE DATA
            let pjs = data.results;

            if (e) {
                 // AYUDA QUE MIENTRAS RECORRE BUSCA SI EL PERSONAJE O LA INFORMACION CUMPLE CON LOS REQUISITOS 
                pjs = pjs.filter(p => p.species.toLowerCase().includes(e.toLowerCase()));
            }

            if (pjs.length === 0) {
                lista.innerHTML = "<p>No hay resultados.</p>";
            } else {
                // RECORRE LA LISTA CON MAP
                lista.innerHTML = pjs.map(p => ` 
                    <div class="character-card">S
                        <img src="${p.image}">
                        <h3>${p.name}</h3>
                        <p><strong>Especie:</strong> ${p.species}</p>
                    </div>
                `).join('');// CONVIERTE LA INFORMACION EN UNA CADENA DE TEXTO
            }
        } catch (err) {S
            lista.innerHTML = `<p>No encontrado.</p>`;// SI ENCUENTRA ERROR MANDA UN MENSAJE 
        }
    }
// PARA QUE EL BOTON EJECUTE MENDIANTE EL CLICK Y PARA LA ESPERA MANDA EL MENSAJE CARGANDO 
    btn.addEventListener('click', () => {
        if (IC.value.trim() !== "") {
            lista.innerHTML = "Cargando...";
            buscar(IC.value.trim(), IS.value.trim());// BUSCA Y ELIMINA ESPACIOS EN BLANCO ADELANTE Y ATRAS 
            // SI NO INGRESO ALGUN DATO MANDA EL MENSAJE 
        } else {
            alert("Escribe un nombre.");
        }
    });
});