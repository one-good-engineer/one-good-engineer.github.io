import { POSTHOG_HOST, POSTHOG_KEY } from "./consent-state";

type PostHog = Awaited<typeof import("posthog-js")>["default"];

let booting: Promise<PostHog> | null = null;

// Imported on demand so the tracker stays out of the critical path of a page that may never be measured.
function boot() {
  booting ??= import("posthog-js").then(({ default: posthog }) => {
    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      defaults: "2026-08-30",
      person_profiles: "always",
      // Declining has to remove the cookies already set, not only stop the next event.
      opt_out_persistence_by_default: true,
      // The privacy policy promises that recordings never carry what someone typed. Masking is
      // the SDK default, but without this line the project dashboard could silently turn it off.
      session_recording: { maskAllInputs: true },
    });
    return posthog;
  });
  return booting;
}

export async function startCapture() {
  const posthog = await boot();
  if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing();
}

export async function stopCapture() {
  // Nothing booted means nothing to stop, and booting here would be the opposite of the request.
  if (!booting) return;
  (await booting).opt_out_capturing();
}
