/** Добавляет basePath к путям из /public (нужно для GitHub Pages в подкаталоге). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path)) return path;
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export const illo = (name: string) => asset(`/illustrations/${name}.webp`);
