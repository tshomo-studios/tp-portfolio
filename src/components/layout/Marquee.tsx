const roles = ["Interior Designer", "Product Designer", "Graphic Designer"];

// Repeat the roles so one copy is wider than any screen; the track holds two
// copies and slides by exactly one copy's width (-50%), so the loop is seamless.
const items = Array.from({ length: 4 }, () => roles).flat();

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0">
      {items.map((role, i) => (
        <li key={i} className="px-5 whitespace-nowrap">
          {role}
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <div className="flex h-9 items-center overflow-hidden text-xs font-medium tracking-wide uppercase opacity-60 select-none">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
