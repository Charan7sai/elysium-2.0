/**
 * Shared page wrapper: consistent vertical spacing and optional horizontal padding.
 * Use flush={true} for full-width sections (e.g. event rows).
 */
export default function PageShell({ id, children, flush = false }) {
  return (
    <section
      id={id}
      className={
        flush ? "pb-20 pt-20" : "px-6 pb-20 pt-20 sm:px-16"
      }
    >
      {children}
    </section>
  );
}
