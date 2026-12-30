const wave =
  'M20 20 q30 -16 60 0' + ' t60 0'.repeat(5) +
  ' q16 28.75 0 57.5' + ' t0 57.5'.repeat(7) +
  ' q-30 16 -60 0' + ' t-60 0'.repeat(5) +
  ' q-16 -28.75 0 -57.5' + ' t0 -57.5'.repeat(7) + 'Z';

export function DesktopNote() {
  return (
    <div className="desktop-note">
      <div className="note-card">
        <svg viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true">
          <path d={wave} vectorEffect="non-scaling-stroke" />
        </svg>
        <h2>psst… come back on a laptop!</h2>
        <p>This picnic is best served on a desktop.</p>
        <a href="mailto:jacobaudree@gmail.com">say hi by email</a>
      </div>
    </div>
  );
}