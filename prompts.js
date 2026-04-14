const PromptEngine = {
    generarPrompt: function (caso, contexto, decision, datos, restricciones) {
        let reglasEspecificas = "";

        if (caso === "caso1") reglasEspecificas = "Enfócate en el riesgo de sesgo y medidas de equidad.";
        if (caso === "caso2") reglasEspecificas = "Diferencia claramente entre tickets estándar e incidentes críticos.";
        if (caso === "caso3") reglasEspecificas = "Valora el equilibrio entre experiencia del cliente y control del fraude.";
        if (caso === "caso4") reglasEspecificas = "Compara arquitecturas (SaaS, Privado, Híbrido) considerando coste y privacidad.";

        return `Actúa como un consultor experto en Diseño de Sistemas de Información. Analiza la siguiente situación:

CONTEXTO: ${contexto}
DECISIÓN A TOMAR: ${decision}
DATOS DISPONIBLES: ${datos}
RESTRICCIONES: ${restricciones}

REGLA ESPECÍFICA PARA ESTE CASO: ${reglasEspecificas}

Debes estructurar tu respuesta de forma razonada siguiendo EXACTAMENTE estos 9 puntos:
1. Resumen breve del problema.
2. Definición exacta de la decisión real a tomar.
3. Datos críticos faltantes que se deberían conseguir.
4. Tres alternativas de solución viables.
5. Comparación estructurada de las alternativas.
6. Recomendación razonada y justificada.
7. Frontera de automatización: Qué automatizar y qué dejar bajo control humano.
8. KPIs (Métricas para medir el éxito).
9. Decisión final: GO, NO-GO, o GO CON CONDICIONES.`;
    }
};