function Illustration({ name, badge, children }) {
  return (
    <div className={"visual " + name} aria-hidden="true">
      <svg
        viewBox="0 0 480 260"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
      <b>{badge}</b>
    </div>
  );
}

export const additionalArtwork = {
  krishi: (
    <Illustration name="krishi" badge="200+ users">
      <circle
        cx="240"
        cy="112"
        r="86"
        stroke="#89ffb9"
        opacity=".35"
        strokeDasharray="3 8"
        strokeWidth="3"
      />
      <path
        className="sprout"
        d="M240 199V108 M240 151Q155 144 157 73Q235 75 240 151 M240 114Q246 43 323 42Q323 109 240 114"
        fill="#144e48"
        stroke="#70ffb9"
        strokeWidth="5"
      />
      <path
        className="sprout"
        d="M188 101L240 151M240 114L294 66"
        stroke="#a8ff9e"
        strokeWidth="4"
      />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          className="field-row"
          style={{ animationDelay: `${i * 0.14}s` }}
          d={`M-10 ${145 + 18 * i} Q90 ${139 + 17 * i} 240 ${192 + 10 * i} Q370 ${150 + 14 * i} 490 ${145 + 18 * i}`}
          stroke="#51f9d2"
          opacity={1 - i * 0.1}
          strokeWidth="2"
        />
      ))}
    </Illustration>
  ),
  payerflow: (
    <Illustration name="payerflow" badge="Verification prototype">
      <path
        className="signal"
        stroke="#84d5ff"
        strokeWidth="4"
        strokeDasharray="6 8"
        d="M113 80H185Q213 80 213 110V130H370M113 180H185Q213 180 213 150V130"
      />
      <g stroke="#b6a0ff" strokeWidth="4">
        <rect x="50" y="50" width="84" height="60" rx="10" />
        <path d="M50 68H134M68 85H105M60 180V168M76 190V156M92 202V144M108 189V157M124 182V166" />
      </g>
      <path
        d="M344 56L410 80V127Q410 174 344 204Q278 174 278 127V80Z"
        stroke="#72e6ff"
        strokeWidth="5"
        fill="#112d52"
      />
      <path
        className="verified"
        pathLength="100"
        d="M316 128L336 148L374 106"
        stroke="#62ffd0"
        strokeWidth="9"
      />
    </Illustration>
  ),
  healops: (
    <Illustration name="healops" badge="Recovery design">
      <path stroke="#87ddff" strokeWidth="5" d="M0 130H480" />
      <path
        stroke="#69ffd1"
        strokeWidth="5"
        className="recovery"
        pathLength="100"
        d="M84 131V90Q84 48 126 48H354Q396 48 396 90V130M383 92L396 105L409 92"
      />
      <path
        stroke="#ab94ff"
        strokeWidth="5"
        className="retry"
        pathLength="100"
        d="M396 130V171Q396 209 352 209H166M182 196L166 209L182 222"
      />
      {[84, 396].map((x) => (
        <rect
          key={x}
          x={x - 24}
          y="106"
          width="48"
          height="48"
          rx="10"
          stroke="#78dfff"
          fill="#102344"
          strokeWidth="4"
        />
      ))}
      <circle
        className="warning"
        cx="240"
        cy="130"
        r="44"
        fill="#242040"
        stroke="#ff98da"
        strokeWidth="4"
      />
      <path stroke="#ff98da" strokeWidth="7" d="M240 108V136M240 151V152" />
    </Illustration>
  ),
  sentiment: (
    <Illustration name="sentiment" badge="IEEE · 2023">
      {[-1, 1].map((dir, i) => (
        <g
          key={dir}
          className="reaction"
          transform={`translate(${240 + dir * 96} 119)`}
          stroke={i ? "#fa91d8" : "#76ffe0"}
          strokeWidth="5"
        >
          <path d="M-45 -63H45Q73 -63 73 -35V30Q73 58 45 58H-25L-53 84V58Q-73 55 -73 30V-35Q-73 -63 -45 -63Z" />
          <path
            className="expression"
            pathLength="100"
            d={`M-26 -21V-13M26 -21V-13M-26 15Q0 ${i ? -10 : 43} 26 15`}
          />
        </g>
      ))}
    </Illustration>
  ),
};
