// QR code factice généré de façon déterministe à partir de l’identifiant
export default function QRCode({ id }) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = h * 31 + id.charCodeAt(i);
  const cells = [];
  for (let y = 0; y < 9; y++)
    for (let x = 0; x < 9; x++) {
      h = (h * 1103515245 + 12345) & 0x7fffffff;
      if (h % 3 < 2 || (x < 3 && y < 3)) cells.push(<rect key={`${x}-${y}`} x={x * 8} y={y * 8} width="8" height="8" />);
    }
  return (
    <svg width="96" height="96" viewBox="0 0 72 72" fill="currentColor" aria-label="QR code de la fiche">
      {cells}
    </svg>
  );
}
