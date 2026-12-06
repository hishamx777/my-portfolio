import type { Metadata } from "next";
import KeystaticApp from "./keystatic";
import { editorEnabled } from "../editor-enabled";

export const metadata: Metadata = { title: "Edit site", robots: { index: false, follow: false } };

// The editor loads its own data in the browser, so it is never an instant navigation.
export const instant = false;

// Separate root layout: the editor gets none of the site's styles or scripts.
export default function KeystaticLayout() {
  return (
    <html lang="en">
      <body>
        {editorEnabled ? (
          <KeystaticApp />
        ) : (
          <p style={{ fontFamily: "system-ui", padding: 40 }}>Editing is not set up on the live site yet. See docs/EDITING.md in the repository.</p>
        )}
      </body>
    </html>
  );
}
