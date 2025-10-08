const slugifyFileName = (originalName) => {
  // Extraire l’extension (.png, .jpg, .pdf, etc.)
  const ext = originalName.split(".").pop();
  // Extraire le nom sans extension
  const baseName = originalName
    .replace(/\.[^/.]+$/, "") // retire extension
    .toLowerCase()
    .normalize("NFD") // supprime accents
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-") // espaces -> -
    .replace(/^-+|-+$/g, ""); // trim -

  return `${baseName}.${ext}`;
};


module.exports = {
  slugifyFileName,
  // slugifyImageJson,
};