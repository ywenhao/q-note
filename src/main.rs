//! Q Note — Slint desktop note board.

#![cfg_attr(target_os = "windows", windows_subsystem = "windows")]
slint::include_modules!();

mod app_state;
mod autostart;
mod i18n;
mod models;
mod note_ordering;
mod slint_app;
mod slint_media;
mod slint_tray;
mod storage;
mod updater;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    #[cfg(target_os = "windows")]
    {
        let app_id: Vec<u16> = env!("Q_NOTE_APP_ID").encode_utf16().chain([0]).collect();
        // SAFETY: app_id is NUL-terminated UTF-16 and lives through the call.
        unsafe {
            windows_sys::Win32::UI::Shell::SetCurrentProcessExplicitAppUserModelID(app_id.as_ptr());
        }
    }

    slint_app::run()
}
