(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const guest = $("guest"), phone = $("phone"), template = $("template");
  const initialTemplate = template.value;
  const notice = $("notice");
  function render() {
    const name = guest.value.trim();
    const url = new URL("/ridho", location.origin);
    if (name) url.searchParams.set("to", name);
    const link = url.toString();
    let message = template.value.replace(/\{nama\}|\{link\}/g, token => token === "{nama}" ? (name || "Tamu Undangan") : link);
    if (!message.includes(link)) message += "\n\n" + link;
    $("previewName").textContent = name || "Tamu Undangan";
    $("url").value = link;
    $("testLink").href = link;
    $("previewMessage").textContent = message;
    return {link, message};
  }
  async function copy(value, label) {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      notice.textContent = label + " berhasil disalin.";
    } catch {
      const field = document.createElement("textarea");
      field.value = value;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch {}
      field.remove();
      notice.textContent = ok ? label + " berhasil disalin." : "Gagal menyalin otomatis. Silakan salin teks secara manual.";
    }
  }
  function normalizePhone(value) {
    const raw = value.trim();
    if (!raw) return "";
    if (!/^\+?[\d\s().-]+$/.test(raw)) return null;
    let digits = raw.replace(/\D/g, "");
    if (digits.startsWith("0")) digits = "62" + digits.slice(1);
    else if (digits.startsWith("8")) digits = "62" + digits;
    return /^[1-9]\d{7,14}$/.test(digits) ? digits : null;
  }
  [guest, template, phone].forEach(el => el.addEventListener("input", () => { notice.textContent = ""; render(); }));
  $("reset").addEventListener("click", () => { template.value = initialTemplate; render(); notice.textContent = "Pesan dikembalikan ke bawaan."; });
  $("copyLink").addEventListener("click", () => copy(render().link, "Link"));
  $("copyMessage").addEventListener("click", () => copy(render().message, "Pesan"));
  $("send").addEventListener("click", () => {
    const number = normalizePhone(phone.value);
    if (number === null) { notice.textContent = "Nomor WhatsApp tidak valid. Gunakan 08… atau kode negara."; phone.focus(); return; }
    const link = "https://wa.me/" + number + "?text=" + encodeURIComponent(render().message);
    window.open(link, "_blank", "noopener,noreferrer");
  });
  render();
})();