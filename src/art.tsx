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
      className="map"
      aria-label="Illustrated Williamsburg map showing Farina e Fuoco near the Bedford Avenue L station"
    >
      <defs>
        <pattern
          id="blocks"
          width="172"
          height="86"
          x="112"
          y="170"
          patternUnits="userSpaceOnUse"
        >
          <rect
            x="16"
            y="13"
            width="140"
            height="60"
            rx="3"
            fill="#e3e3ca"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M16 43H156M45 13V43M82 13V43M125 13V43M62 43V73M112 43V73"
            stroke="currentColor"
            opacity=".22"
            fill="none"
          />
        </pattern>
        <g
          id="tree"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M0 3C-17 4-9-17 0-18C10-17 16 4 0 3Z" fill="#9bb280" />
          <path d="M0 9V-9M0 0l5-5M0-3l-4-4" />
        </g>
      </defs>
      <g transform="rotate(-19 250 170)">
        <rect x="-120" y="-120" width="740" height="600" fill="url(#blocks)" />
        <rect
          x="300"
          y="183"
          width="140"
          height="60"
          rx="3"
          fill="#c5d3a9"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M300 219Q365 190 397 243M350 205L386 183"
          stroke="var(--paper)"
          strokeWidth="5"
          fill="none"
        />
        {[
          [320, 207],
          [340, 224],
          [386, 212],
          [418, 219],
          [405, 207],
        ].map(([x, y]) => (
          <use key={x} href="#tree" x={x} y={y} />
        ))}
        <g
          fill="currentColor"
          fontSize="14"
          fontWeight="850"
          letterSpacing="1.4"
          textAnchor="middle"
        >
          <text x="370" y="89">
            N 8TH ST
          </text>
          <text x="370" y="175">
            N 7TH ST
          </text>
          <text x="198" y="261">
            N 6TH ST
          </text>
          <text transform="translate(117 83) rotate(-90)">BEDFORD AVE</text>
          <text transform="translate(289 254) rotate(-90)">DRIGGS AVE</text>
        </g>
        <path
          d="M134 170H244"
          stroke="var(--red)"
          strokeLinecap="round"
          strokeWidth="4"
          strokeDasharray="2 9"
        />
        <circle
          cx="112"
          cy="170"
          r="17"
          fill="var(--green)"
          stroke="var(--paper)"
          strokeWidth="3"
        />
        <text
          transform="translate(112 170) rotate(19)"
          y="7"
          fill="var(--paper)"
          fontWeight="900"
          fontSize="20"
          textAnchor="middle"
        >
          L
        </text>
      </g>
      <g transform="translate(250 170)">
        <ellipse rx="14" ry="4" fill="var(--green)" opacity=".28" />
        <path
          d="M0 0C-10-13-46-49-46-77a46 46 0 1 1 92 0C46-49 10-13 0 0Z"
          fill="var(--red)"
          stroke="var(--paper)"
          strokeWidth="3"
        />
        <circle cy="-77" r="32" fill="var(--paper)" />
        <image href="./fire.svg" x="-17" y="-100" width="34" height="44" />
      </g>
    </svg>
  );
}
