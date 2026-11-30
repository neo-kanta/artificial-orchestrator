export function initialMonitorRefreshState() {
  return {
    status: "idle",
    lastSuccessAt: null,
    error: null
  };
}

export function monitorRefreshSucceeded(_state = {}, now = new Date()) {
  return {
    status: "ready",
    lastSuccessAt: toIso(now),
    error: null
  };
}

export function monitorRefreshFailed(state = {}, error, now = new Date()) {
  return {
    status: "stale",
    lastSuccessAt: state.lastSuccessAt ?? null,
    error: errorMessage(error),
    failedAt: toIso(now)
  };
}

export function monitorRefreshNotice(state = {}) {
  if (state.status !== "stale" || !state.error) return null;

  const updated = state.lastSuccessAt ? ` Last successful update: ${formatTime(state.lastSuccessAt)}.` : " No monitor data has loaded yet.";
  return {
    message: `Live monitor could not refresh: ${state.error}.${updated} Use Refresh to retry.`,
    error: true
  };
}

function errorMessage(error) {
  const message = error?.message ?? String(error ?? "Unknown monitor error");
  return message.replace(/\s+/g, " ").trim() || "Unknown monitor error";
}

function toIso(value) {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function formatTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "unknown";
  return date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}
