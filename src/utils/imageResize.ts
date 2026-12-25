// Shrinks an uploaded picture to a small JPEG data URL so it fits in localStorage
// (a phone photo is several MB; this keeps it to roughly 20–60 KB).
// Pass keepTransparency for icons and symbols: they come back as PNG with their see-through parts kept.
export async function resizeImageToDataUrl(file: File, maxSide = 400, quality = 0.82, keepTransparency = false): Promise<string> {
    if (!file.type.startsWith("image/")) throw new Error("That file isn't an image.");
    if (file.size > 25 * 1024 * 1024) throw new Error("That image is too large. Choose one smaller than 25 MB.");

    const url = URL.createObjectURL(file);
    try {
        const image = await new Promise<HTMLImageElement>((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error("That image couldn't be read."));
            img.src = url;
        });

        const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
        const width = Math.max(1, Math.round(image.naturalWidth * scale));
        const height = Math.max(1, Math.round(image.naturalHeight * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Your browser couldn't process the image.");
        if (keepTransparency) {
            context.drawImage(image, 0, 0, width, height);
            return canvas.toDataURL("image/png");
        }
        // JPEG has no transparency, so transparent PNGs get a dark background instead of black.
        context.fillStyle = "#1c2030";
        context.fillRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);
        return canvas.toDataURL("image/jpeg", quality);
    } finally {
        URL.revokeObjectURL(url);
    }
}
