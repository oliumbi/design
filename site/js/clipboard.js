/* ==========================================================================
   design.oliumbi — clipboard helper
   Uses the async Clipboard API in secure contexts and falls back to a
   temporary textarea. Returns true only when the copy actually succeeded.
   ========================================================================== */

export async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      /* permission denied or unavailable — try the fallback below */
    }
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.setAttribute("aria-hidden", "true");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "0";
  area.style.opacity = "0";
  document.body.appendChild(area);
  try {
    area.select();
    const copied = document.execCommand("copy");
    return copied === true;
  } catch (error) {
    return false;
  } finally {
    area.remove();
  }
}
