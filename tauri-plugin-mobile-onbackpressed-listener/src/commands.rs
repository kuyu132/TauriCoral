use tauri::{AppHandle, command, Runtime};

use crate::models::*;
use crate::Result;
use crate::MobileOnbackpressedListenerExt;

#[command]
pub(crate) async fn ping<R: Runtime>(
    app: AppHandle<R>,
    payload: PingRequest,
) -> Result<PingResponse> {
    app.mobile_onbackpressed_listener().ping(payload)
}
