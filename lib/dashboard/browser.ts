/**
 * Browser-only helpers (download, share, clipboard, images). All fail soft.
 */

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadText(text: string, filename: string, type = "text/plain") {
  downloadBlob(new Blob([text], { type: `${type};charset=utf-8` }), filename);
}

/** Renders an inline <svg> to a PNG with a white card, caption, and downloads it. */
export async function downloadSvgAsPng(svg: SVGSVGElement, filename: string, caption?: string[]) {
  const xml = new XMLSerializer().serializeToString(svg);
  const img = new Image();
  const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Could not render QR image"));
    img.src = src;
  });

  const size = 900;
  const pad = 90;
  const captionH = caption?.length ? 70 + caption.length * 44 : 0;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size + captionH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, pad, pad, size - pad * 2, size - pad * 2);

  if (caption?.length) {
    ctx.textAlign = "center";
    caption.forEach((line, i) => {
      ctx.fillStyle = i === 0 ? "#172b4d" : "#52637f";
      ctx.font = i === 0 ? "bold 44px sans-serif" : "32px sans-serif";
      ctx.fillText(line, size / 2, size + 10 + i * 48);
    });
  }

  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/png"));
  if (!blob) throw new Error("Could not create image");
  downloadBlob(blob, filename);
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** Uses the native share sheet when available, otherwise copies to clipboard. */
export async function shareOrCopy(data: { title: string; text: string }): Promise<"shared" | "copied" | "cancelled" | "failed"> {
  if (typeof navigator !== "undefined" && "share" in navigator) {
    try {
      await navigator.share(data);
      return "shared";
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return "cancelled";
    }
  }
  return (await copyText(`${data.title}\n${data.text}`)) ? "copied" : "failed";
}

/** Reads an image file, center-crops and downsizes it to a square JPEG data URL. */
export async function fileToAvatar(file: File, size = 256): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("That file isn't a readable image."));
      img.src = url;
    });
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas not supported");
    ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, size, size);
    return canvas.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function readStorage<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked — the demo still works in memory */
  }
}

export function clearStorage(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}
