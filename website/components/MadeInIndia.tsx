// The ring of text turns as the page scrolls (see --scroll in ScrollEffects); the lion stays still.
export default function MadeInIndia({ size = "11rem" }: { size?: string }) {
  return (
    <div className="badge" style={{ ["--size" as string]: size }} role="img" aria-label="Made in India">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/madeinindia.svg" alt="" className="ring" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/lion.svg" alt="" className="lion" />
    </div>
  );
}
