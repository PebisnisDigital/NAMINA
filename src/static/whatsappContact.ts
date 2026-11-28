/** Keep WhatsApp text in the dedicated Studio field; read legacy ?text links safely. */
export function whatsappMessageFromUrl(url: string): string {
  try {
    return new URL(url).searchParams.get("text") ?? "";
  } catch {
    return "";
  }
}

/** URLSearchParams encodes newlines and emoji so WhatsApp opens a ready-to-send message. */
export function whatsappWithMessage(url: string, message?: string): string {
  if (!url || message === undefined) return url;
  try {
    const parsed = new URL(url);
    if (message.trim()) parsed.searchParams.set("text", message.trim());
    else parsed.searchParams.delete("text");
    return parsed.toString();
  } catch {
    return url;
  }
}
