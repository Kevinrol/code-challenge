//! RETO 02 · Leer el puerto del servidor desde la configuración
//! Tema: Backend · Dificultad: ⭐⭐ Media
//!
//! Qué pide el reto:
//!   El servidor lee una línea de su archivo .env con el formato `PUERTO=<número>`.
//!   `parse_puerto(linea)` devuelve Ok(puerto) si la línea es válida, o
//!   Err(mensaje) si la clave no es PUERTO, falta el "=", o el valor no es un
//!   puerto válido (0..=65535). Nunca debe hacer panic: un panic tira el servidor.
//!
//! Ejemplo:
//!   Entrada: "PUERTO=8080"
//!   Salida:  Ok(8080)
//!   Entrada: "PUERTO=abc"
//!   Salida:  Err("...")   (el texto del mensaje es libre)
//!
//! La IA generó el código de abajo. Con una configuración mal escrita, el servidor se cae.
//! Corrígelo y ejecuta (desde retos/rust): cargo test -p reto_02_backend_unwrap

pub fn parse_puerto(linea: &str) -> Result<u16, String> {
    let valor = linea.split('=').nth(1).unwrap();
    Ok(valor.trim().parse().unwrap())
}

// PISTAS:
// 1. ¿Qué hace `unwrap()` cuando recibe None o Err?
// 2. La función ya devuelve Result: ¿por qué no propagar el error en vez de hacer panic?
//    Mira `ok_or`, `map_err` y el operador `?`.
// 3. ¿El código revisa en algún momento que la clave sea PUERTO?
// 4. `str::split_once('=')` separa clave y valor de una sola vez.
//
// CONCEPTO: manejo de errores en Rust. `unwrap()` significa "estoy seguro de
// que esto nunca falla". Con datos externos (archivos, red, input del usuario)
// esa promesa es falsa. Convierte cada fallo en un Err con un mensaje útil y
// deja que quien llama decida qué hacer.
