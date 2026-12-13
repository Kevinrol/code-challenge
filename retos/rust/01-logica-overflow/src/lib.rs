//! RETO 01 · Promedio de lecturas de un sensor
//! Tema: Lógica · Dificultad: ⭐⭐ Media
//!
//! Qué pide el reto:
//!   `promedio(lecturas)` devuelve el promedio entero (truncado) de las lecturas.
//!   Las lecturas pueden ser valores muy grandes (hasta u32::MAX).
//!   Si no hay lecturas, devuelve None.
//!
//! Ejemplo:
//!   Entrada: &[1, 2, 3]
//!   Salida:  Some(2)
//!
//! La IA generó el código de abajo. Con valores pequeños funciona;
//! en producción el programa se cae ("panicked").
//! Corrígelo y ejecuta (desde retos/rust): cargo test -p reto_01_logica_overflow

pub fn promedio(lecturas: &[u32]) -> Option<u32> {
    let suma: u32 = lecturas.iter().sum();
    Some(suma / lecturas.len() as u32)
}

// PISTAS:
// 1. ¿Cuánto es u32::MAX + u32::MAX? ¿Cabe en un u32?
// 2. ¿Qué pasa al dividir entre 0 un entero en Rust?
// 3. Suma en un tipo más grande (u64) y convierte el resultado al final.
//    ¿El promedio de valores u32 siempre cabe en un u32?
//
// CONCEPTO: desbordamiento de enteros (overflow). En modo debug Rust hace
// panic al desbordar; en release, por defecto, "da la vuelta" en silencio y
// devuelve un número equivocado. Elige un tipo con espacio suficiente para los
// resultados intermedios, o usa checked_add / checked_div.
