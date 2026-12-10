// Casca fininha do Tauri. Toda a lógica do app vive no frontend (src/),
// em TypeScript. Não é pra colocar regra de negócio aqui.

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("erro ao iniciar o DIN DIN hub");
}
