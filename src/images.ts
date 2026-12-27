// Browsers skip unsupported formats, but a failed AVIF request does not
// automatically fall through to the WebP in <img>.
for (const image of document.querySelectorAll<HTMLImageElement>('picture img')) {
  const source = image.parentElement?.querySelector('source[type="image/avif"]')
  if (!source) continue
  function fallback() {
    if (image.currentSrc.endsWith('.avif')) source?.remove()
  }
  if (image.complete && !image.naturalWidth && image.currentSrc) fallback()
  else image.addEventListener('error', fallback, { once: true })
}

export async function decodePhoto(image: HTMLImageElement) {
  const source = image.parentElement?.querySelector('source[type="image/avif"]')
  try {
    await image.decode()
  } catch (error) {
    // Switching sources also rejects a pending decode, sometimes before 'error'.
    if (!source || image.currentSrc === image.src && image.complete) throw error
    source.remove()
    await image.decode()
  }
}
