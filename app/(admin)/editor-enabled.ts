/**
 * The editor saves to local files in development and through GitHub on the
 * live site. Without the GitHub setup (docs/EDITING.md) it is switched off in
 * production so nobody can poke at it.
 */
export const editorEnabled = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github";
