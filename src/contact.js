// Public Formspree ID. Notification recipients are managed in Formspree.
export function contactEndpoint(id) {
  return (
    "https://formspree.io/f/" + encodeURIComponent(id?.trim() || "xljnzbpe")
  );
}
