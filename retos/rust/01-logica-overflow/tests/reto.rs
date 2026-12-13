use reto_01_logica_overflow::promedio;

#[test]
fn ejemplo_del_enunciado() {
    assert_eq!(promedio(&[1, 2, 3]), Some(2));
}

#[test]
fn sin_lecturas_devuelve_none() {
    assert_eq!(promedio(&[]), None);
}

#[test]
fn valores_grandes_no_desbordan() {
    assert_eq!(promedio(&[u32::MAX, u32::MAX]), Some(u32::MAX));
    assert_eq!(promedio(&[u32::MAX, 1]), Some(u32::MAX / 2 + 1));
}
