export default function AmbientLight() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background: `
          radial-gradient(50vw 50vw at 78% -6%, rgba(231,194,119,.16), transparent 60%),
          radial-gradient(46vw 46vw at 8% 18%, rgba(90,120,170,.13), transparent 62%),
          radial-gradient(60vw 50vw at 50% 116%, rgba(231,194,119,.08), transparent 60%)
        `,
      }}
    />
  );
}
