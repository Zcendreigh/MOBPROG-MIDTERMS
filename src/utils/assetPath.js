// Builds the correct URL for files inside the "public" folder.
// Needed because GitHub Pages serves the site from /repository-name/
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`
