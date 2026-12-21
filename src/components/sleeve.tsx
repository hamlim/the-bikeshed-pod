export function Sleeve({ id }: { id: string }) {
  return (
    <span aria-hidden="true" className={"sleeve print-" + (Number(id) % 5)}>
      <span className="imprint">
        THE BIKESHED POD <span>●●●</span>
      </span>
      <span className="press-art" />
      <span className="serial">
        BSP — {id.padStart(3, "0")} <span>STEREO</span>
      </span>
    </span>
  );
}
