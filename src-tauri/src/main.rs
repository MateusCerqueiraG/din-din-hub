// Impede abrir um console extra no Windows em build de release.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    din_din_hub_lib::run()
}
