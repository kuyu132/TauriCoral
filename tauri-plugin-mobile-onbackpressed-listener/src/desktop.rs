use serde::de::DeserializeOwned;
use tauri::{plugin::PluginApi, AppHandle, Runtime};

use crate::models::*;

pub fn init<R: Runtime, C: DeserializeOwned>(
  app: &AppHandle<R>,
  _api: PluginApi<R, C>,
) -> crate::Result<MobileOnbackpressedListener<R>> {
  Ok(MobileOnbackpressedListener(app.clone()))
}

/// Access to the mobile-onbackpressed-listener APIs.
pub struct MobileOnbackpressedListener<R: Runtime>(AppHandle<R>);

impl<R: Runtime> MobileOnbackpressedListener<R> {
  pub fn ping(&self, payload: PingRequest) -> crate::Result<PingResponse> {
    Ok(PingResponse {
      value: payload.value,
    })
  }
}
