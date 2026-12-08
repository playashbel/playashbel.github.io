"use strict";

const form = document.querySelector("form[data-action]");
if (form) {
  const fields = new URLSearchParams(location.search);
  if (form.dataset.action === "register") {
    const sources = new Set(["instagram", "discord", "reddit", "youtube", "x", "bluesky", "steam", "press", "direct"]);
    const requested = fields.get("utm_source")?.trim().toLowerCase();
    if (requested && form.elements.source.value === "direct") {
      form.elements.source.value = sources.has(requested) ? requested : "other";
    }
  } else {
    const key = fields.get("key") || "";
    if (/^[a-f0-9]{64}$/.test(key)) {
      form.elements.key.value = key;
    } else {
      form.hidden = true;
      document.querySelector("[role='status']").textContent = "Open the complete unsubscribe link supplied in your ASHBEL email.";
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    if (button.disabled) return;
    button.disabled = true;
    const status = document.querySelector("[role='status']");
    status.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        headers: { Accept: "application/json" },
        body: new URLSearchParams(new FormData(form)),
        signal: AbortSignal.timeout(20000)
      });
      if (response.status === 422) {
        status.textContent = "Check your email address and the consent box, then try again.";
        return;
      }
      if (!response.ok || (await response.json()).ok !== true) throw new Error("Unconfirmed");
      form.reset();
      location.assign(form.dataset.confirm);
    } catch {
      status.textContent = "We couldn’t confirm your request. Please try again.";
    } finally {
      button.disabled = false;
    }
  });
}
