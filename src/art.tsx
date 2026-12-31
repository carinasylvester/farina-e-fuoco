export function Logo() {
  return (
    <a className="logo" href="#top">
      <img src="./fire.svg" alt="" />
      Farina <i>e</i> Fuoco
    </a>
  );
}
export function Drawing({ n = 0 }) {
  return (
    <svg
      viewBox="0 0 100 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {n === 0 ? (
        <>
          <path d="M47 27C14 7-6 60 25 76Q47 89 66 79C95 75 97 29 70 24Q62 21 47 27Z" />
          <path
            d="M48 28Q43 13 29 11L40 7Q51 12 51 27L69 15L58 29L76 35L55 34L50 47L44 34L25 36L40 28L28 21Z"
            fill="currentColor"
          />
          <path d="M18 48Q15 62 29 69M24 48L24 53M68 70Q80 63 80 50" />
        </>
      ) : n === 1 ? (
        <>
          <path d="M6 67C6 2 94 2 94 67ZM23 66C23 22 77 22 77 66M4 76H96M50 19V31M25 28L32 37M74 28L67 37M10 46L24 51M90 46L76 51" />
          <path
            d="M44 65Q33 59 45 48L46 55Q55 51 52 42Q68 59 56 65"
            fill="currentColor"
          />
        </>
      ) : n === 2 ? (
        <>
          <path d="M8 24Q50 -2 92 24L52 82ZM11 30Q48 7 87 30M22 29Q25 51 31 30Q36 19 39 42T46 23" />
          <circle cx="64" cy="34" r="7" />
          <circle cx="51" cy="57" r="6" />
        </>
      ) : (
        <>
          <path d="M50 81Q50 44 80 19M51 68Q12 68 10 24Q55 20 51 68L22 35M54 55Q41 13 91 8Q98 50 54 55ZM63 38L78 32M36 51L35 38" />
        </>
      )}
    </svg>
  );
}
export function Stamp() {
  return (
    <div className="stamp" aria-label="Brooklyn, New York. Est. 1987">
      <svg viewBox="0 0 140 140" aria-hidden="true">
        <defs>
          <path id="arc" d="M16 70a54 54 0 1 1 108 0a54 54 0 1 1 -108 0" />
          <path id="under" d="M6 70a64 64 0 0 0 128 0" />
        </defs>
        <g
          fill="currentColor"
          textAnchor="middle"
          fontWeight="950"
          fontSize="15"
          letterSpacing="2"
        >
          <text>
            <textPath href="#arc" startOffset="25%">
              BROOKLYN, NY
            </textPath>
          </text>
          <text>
            <textPath href="#under" startOffset="50%">
              EST. 1987
            </textPath>
          </text>
          <text x="13" y="90">
            ★
          </text>
          <text x="128" y="90">
            ★
          </text>
        </g>
      </svg>
      <Drawing />
    </div>
  );
}
export function Strip() {
  return (
    <div className="strip">
      {[
        "Fatto a mano",
        "Wood fired",
        "48-hour dough",
        "Made in Brooklyn",
        "Buon appetito",
      ].map((s, i) => (
        <span key={s}>
          <Drawing n={[2, 1, 3, 0, 2][i]} />
          {s}
        </span>
      ))}
    </div>
  );
}
export function MapArt() {
  return (
    <svg
      viewBox="0 0 500 340"
      role="img"
      aria-label="Illustrated map of Williamsburg near Bedford Avenue"
      className="map"
    >
      <g
        transform="rotate(-25 250 170)"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      >
        {[0, 100, 200, 300, 400, 500].map((x) => (
          <path key={x} d={`M${x} -150v650m20 0v-650`} />
        ))}
        {[0, 70, 140, 210, 280, 350].map((y) => (
          <rect
            key={y}
            x="-120"
            y={y}
            width="750"
            height="23"
            fill="var(--paper)"
          />
        ))}
        <g
          fill="currentColor"
          stroke="none"
          fontSize="14"
          fontWeight="850"
          letterSpacing="2"
        >
          <text x="20" y="156">
            N 7TH ST
          </text>
          <text x="330" y="226">
            N 6TH ST
          </text>
          <text transform="translate(215 335) rotate(-90)">BEDFORD AVE</text>
        </g>
      </g>
      <path d="M270 184Q162 75 270 58Q378 75 270 184" fill="var(--red)" />
      <circle cx="270" cy="110" r="39" fill="var(--paper)" />
      <image href="./fire.svg" x="249" y="81" width="42" height="54" />
    </svg>
  );
}
