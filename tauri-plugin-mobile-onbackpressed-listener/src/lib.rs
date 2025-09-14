use tauri::{
  plugin::{Builder, TauriPlugin},
  Manager, Runtime,
};

pub use models::*;

#[cfg(desktop)]
mod desktop;
#[cfg(mobile)]
mod mobile;

mod commands;
mod error;
mod models;

pub use error::{Error, Result};

#[cfg(desktop)]
use desktop::MobileOnbackpressedListener;
#[cfg(mobile)]
use mobile::MobileOnbackpressedListener;

/// Extensions to [`tauri::App`], [`tauri::AppHandle`] and [`tauri::Window`] to access the mobile-onbackpressed-listener APIs.
pub trait MobileOnbackpressedListenerExt<R: Runtime> {
  fn mobile_onbackpressed_listener(&self) -> &MobileOnbackpressedListener<R>;
}

impl<R: Runtime, T: Manager<R>> crate::MobileOnbackpressedListenerExt<R> for T {
  fn mobile_onbackpressed_listener(&self) -> &MobileOnbackpressedListener<R> {
    self.state::<MobileOnbackpressedListener<R>>().inner()
  }
}

/// Initializes the plugin.
pub fn init<R: Runtime>() -> TauriPlugin<R> {
  Builder::new("mobile-onbackpressed-listener")
    .invoke_handler(tauri::generate_handler![commands::ping])
    .setup(|app, api| {
      #[cfg(mobile)]
      let mobile_onbackpressed_listener = mobile::init(app, api)?;
      #[cfg(desktop)]
      let mobile_onbackpressed_listener = desktop::init(app, api)?;
      app.manage(mobile_onbackpressed_listener);
      Ok(())
    })
    .build()
}
