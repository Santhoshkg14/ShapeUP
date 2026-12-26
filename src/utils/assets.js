// Resolve assets stored under /public so they work in both dev (/) and GitHub Pages (/ShapeUP/)
export function assetUrl(path) {
  const base = import.meta.env.BASE_URL || '/';
  const cleaned = path.replace(/^\/+/, '');
  return `${base}${encodeURI(cleaned)}`;
}
