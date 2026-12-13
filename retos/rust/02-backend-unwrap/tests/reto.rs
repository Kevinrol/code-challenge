use reto_02_backend_unwrap::parse_puerto;

#[test]
fn ejemplo_del_enunciado() {
    assert_eq!(parse_puerto("PUERTO=8080"), Ok(8080));
    assert!(parse_puerto("PUERTO=abc").is_err());
}

#[test]
fn tolera_espacios_en_el_valor() {
    assert_eq!(parse_puerto("PUERTO= 3000 "), Ok(3000));
}

#[test]
fn sin_igual_es_error() {
    assert!(parse_puerto("PUERTO").is_err());
}

#[test]
fn fuera_de_rango_es_error() {
    assert!(parse_puerto("PUERTO=70000").is_err());
}

#[test]
fn otra_clave_es_error() {
    assert!(parse_puerto("HOST=8080").is_err());
}
