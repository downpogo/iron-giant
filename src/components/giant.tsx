export function GiantMark({ size = 32 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 36 36" className="fill-primary">
      <path d="M16 2h4v6h8v4h4v4h4v10h-4v4H4v-4H0V16h4v-4h4V8h8z" />
      <path d="M8 16h20v10H8z" fill="var(--sidebar)" />
      <path d="M12 18h4v6h-4zM20 18h4v6h-4z" />
    </svg>
  );
}

export function GiantAtNight() {
  return (
    <svg
      aria-hidden="true"
      width="432"
      height="114"
      viewBox="0 0 144 38"
      className="h-auto max-w-full shrink-0"
      shapeRendering="crispEdges"
    >
      <path
        d="M6 19h3v-2h4v-2h2v-2h8v2h3v3h4v2h3v1H6zM105 13h3v-2h4V9h2V7h7v2h2v3h4v1h2v2h-24zM122 27h3v-2h3v-1h6v1h2v2h3v1h-17z"
        fill="var(--bubble)"
      />
      <path
        d="M8 19h2v-1h4v-2h2v-2h6v2h3v3h4v1H8zM108 13h1v-1h4v-2h2V8h5v2h2v3h4v1h-18z"
        fill="var(--selected)"
      />
      <path
        d="M5 21h29v1H5zM104 15h26v1h-26zM121 28h19v1h-19zM19 24h7v1h-7zM111 18h5v1h-5z"
        fill="var(--outline)"
      />
      <path
        d="M40 6h1v2h2v1h-2v2h-1v-2h-2v-1h2zM105 25h1v2h2v1h-2v2h-1v-2h-2v-1h2z"
        fill="var(--accent)"
      />
      <path
        d="M33 26h1v2h2v1h-2v2h-1v-2h-2v-1h2zM90 2h1v2h2v1h-2v2h-1v-2h-2v-1h2z"
        fill="var(--code-ink)"
      />
      <path d="M49 22h1v1h-1zM28 8h1v1h-1zM135 10h1v1h-1zM98 18h1v1h-1z" fill="var(--accent)" />
      <path
        d="M44 35h9v-1h38v1h9v1h-9v1H53v-1h-9zM35 35h5v1h-5zM103 35h5v1h-5z"
        fill="var(--bubble)"
      />
      <path d="M71 0h2v1h1v2h-1v3h-2V3h-1V1h1z" fill="var(--giant-outline)" />
      <path d="M71 1h2v2h-2z" fill="var(--giant-blue)" />
      <path
        d="M61 6h4V5h14v1h4v2h2v3h2v1h1v7h-1v1h-2v2h-2v2h-2v3H63v-3h-2v-2h-2v-2h-2v-1h-1v-7h1v-1h2V8h2z"
        fill="var(--giant-outline)"
      />
      <path
        d="M60 9h2V7h4V6h12v1h4v2h2v12h-2v2h-3v2H65v-2h-3v-2h-2zM57 13h2v6h-2zM85 13h2v6h-2z"
        fill="var(--giant-shadow)"
      />
      <path d="M60 9h2V7h4V6h12v1h4v2h1v11h-2v2H62v-2h-2z" fill="var(--giant-blue)" />
      <path
        d="M60 9h2V7h4V6h12v1H66v1h-3v2h-2v8h-1zM57 13h2v3h-2zM85 13h1v3h-1z"
        fill="var(--giant-highlight)"
      />
      <path d="M63 8h3v1h-3zM61 10h1v2h-1z" fill="var(--giant-reflection)" />
      <path d="M64 11h16v1h2v8h-2v1H64v-1h-2v-8h2z" fill="var(--giant-outline)" />
      <path d="M66 14h3v5h-3zM75 14h3v5h-3z" fill="var(--giant-shade)" />
      <path d="M66 14h3v4h-3zM75 14h3v4h-3z" fill="var(--giant-light)" />
      <path d="M62 24h20v1h3v2h2v3h1v4h-2v1H58v-1h-2v-4h1v-3h2v-2h3z" fill="var(--giant-outline)" />
      <path d="M60 26h24v2h2v3h1v2H57v-2h1v-3h2z" fill="var(--giant-shadow)" />
      <path d="M60 26h3v5h-5v-3h2zM81 26h3v2h2v3h-5z" fill="var(--giant-blue)" />
      <path d="M60 26h2v1h-2zM58 28h2v2h-2zM83 27h1v1h-1z" fill="var(--giant-highlight)" />
      <path d="M61 23h22v1h1v4h-1v5h2v2H59v-2h2v-5h-1v-4h1z" fill="var(--giant-outline)" />
      <path d="M61 24h22v4h-1v5H62v-5h-1z" fill="var(--giant-shade)" />
      <path d="M61 24h21v3h-1v5H62v-5h-1z" fill="var(--giant-reflection)" />
      <path d="M61 24h22v1H61z" fill="var(--giant-light)" />
      <path d="M60 33h24v1H60z" fill="var(--giant-highlight)" />
      <path
        d="M72 26h1v2h-1v3h-1v-3h1v-2zM68 26h1v1h-1v1h-1v1h1v1h1v1h-1v-1h-1v-1h-1v-1h1v-1h1zM75 26h1v1h1v1h1v1h-1v1h-1v1h-1v-1h1v-1h1v-1h-1v-1h-1z"
        fill="var(--giant-blue)"
      />
    </svg>
  );
}
