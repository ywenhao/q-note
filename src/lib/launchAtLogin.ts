import { appInfo, platform } from "nsh";
import { Application } from "nsh/desktop";
import { Startup } from "q-note/native";

// Keep the LaunchAgent on macOS so changing the switch needs no additional approval.
const hasLoginItem = () =>
  !appInfo().development &&
  (platform.os === "windows" || platform.os === "linux");

export async function launchAtLogin() {
  return (
    (hasLoginItem() && (await Application.launchAtLogin())) || Startup.enabled()
  );
}

async function enableLoginItem() {
  try {
    await Application.setLaunchAtLogin(true);
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ERR_FEATURE_UNAVAILABLE_ON_PLATFORM"
    )
      return false;
    throw error;
  }
  if (await Application.launchAtLogin()) return true;

  // Windows can keep a login item disabled in Task Manager after registration.
  await Application.setLaunchAtLogin(false);
  return false;
}

export async function saveWithLaunchAtLogin(
  enabled: boolean,
  save: () => Promise<unknown>,
) {
  if (platform.os === "web") return save();

  const legacy = Startup.enabled();
  const system = hasLoginItem() && (await Application.launchAtLogin());
  if (enabled === (legacy || system)) return save();

  const undo: (() => void | Promise<void>)[] = [];
  try {
    if (enabled) {
      if (hasLoginItem() && (await enableLoginItem())) {
        undo.push(() => Application.setLaunchAtLogin(false));
      } else {
        Startup.setEnabled(true);
        undo.push(() => Startup.setEnabled(false));
      }
    } else {
      if (system) {
        await Application.setLaunchAtLogin(false);
        undo.push(() => Application.setLaunchAtLogin(true));
      }
      if (legacy) {
        Startup.setEnabled(false);
        undo.push(() => Startup.setEnabled(true));
      }
    }
    await save();
  } catch (error) {
    for (const restore of undo.reverse()) {
      try {
        await restore();
      } catch (restoreError) {
        console.error(restoreError);
      }
    }
    throw error;
  }
}
