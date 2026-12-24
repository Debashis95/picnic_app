export function AcousticGuitarLogo({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g transform="rotate(-42 32 32)">
        {/* Neck & Fretboard */}
        <rect x="29" y="8" width="6" height="24" rx="1.2" fill="#5C3419" />
        {/* Frets */}
        <line x1="29.4" y1="13" x2="34.6" y2="13" stroke="#E7C99B" strokeWidth="0.9" />
        <line x1="29.4" y1="17.5" x2="34.6" y2="17.5" stroke="#E7C99B" strokeWidth="0.9" />
        <line x1="29.4" y1="22" x2="34.6" y2="22" stroke="#E7C99B" strokeWidth="0.9" />
        <line x1="29.4" y1="26.5" x2="34.6" y2="26.5" stroke="#E7C99B" strokeWidth="0.9" />

        {/* Headstock */}
        <rect x="27.5" y="2.5" width="9" height="7" rx="1.8" fill="#46250F" />
        {/* Tuning Pegs */}
        <circle cx="26" cy="4.3" r="1.2" fill="#D99B26" />
        <circle cx="26" cy="7.5" r="1.2" fill="#D99B26" />
        <circle cx="38" cy="4.3" r="1.2" fill="#D99B26" />
        <circle cx="38" cy="7.5" r="1.2" fill="#D99B26" />

        {/* Dreadnought Acoustic Body */}
        <path
          d="M32 28C25.5 28 21.5 31.8 22 36.8C22.3 39.2 23.6 40.6 22.8 42.3C21.2 44.5 18.8 46.8 18.8 51C18.8 57.5 24.4 61 32 61C39.6 61 45.2 57.5 45.2 51C45.2 46.8 42.8 44.5 41.2 42.3C40.4 40.6 41.7 39.2 42 36.8C42.5 31.8 38.5 28 32 28Z"
          fill="#E59846"
          stroke="#7A4016"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Inner warm highlight */}
        <path
          d="M27.5 31.5C24.8 32.8 24.2 35.4 24.5 37.8"
          stroke="#F8D29C"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M23 47.5C21.8 50 22 53.5 24 55.8"
          stroke="#F8D29C"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Tortoise Pickguard */}
        <path
          d="M35.8 39.5C38.6 40.4 40.3 43.2 39.4 46C38.7 48.2 36.8 48.5 35.5 47.2C34.2 45.9 35.2 43.6 34.8 41.5L35.8 39.5Z"
          fill="#7D2D1B"
        />

        {/* Rosette & Soundhole */}
        <circle cx="32" cy="40.5" r="5.6" fill="#FBE5BD" stroke="#8E4E21" strokeWidth="1" />
        <circle cx="32" cy="40.5" r="4.1" fill="#32180A" />

        {/* Bridge */}
        <rect x="26.5" y="50.5" width="11" height="3.4" rx="1.4" fill="#3D1F0D" />
        <rect x="28" y="51.6" width="8" height="1" rx="0.5" fill="#F8EBD4" />

        {/* Strings */}
        <line x1="29.8" y1="7" x2="29.8" y2="51.6" stroke="#FFF9EC" strokeWidth="0.65" opacity="0.9" />
        <line x1="31.3" y1="7" x2="31.3" y2="51.6" stroke="#FFF9EC" strokeWidth="0.65" opacity="0.9" />
        <line x1="32.7" y1="7" x2="32.7" y2="51.6" stroke="#FFF9EC" strokeWidth="0.65" opacity="0.9" />
        <line x1="34.2" y1="7" x2="34.2" y2="51.6" stroke="#FFF9EC" strokeWidth="0.65" opacity="0.9" />
      </g>
    </svg>
  )
}

export function AdventureBikeLogo({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Rear Luggage Pannier Box */}
      <rect x="6" y="21" width="11" height="9" rx="2" fill="#475569" stroke="#1E293B" strokeWidth="1.6" />
      <line x1="8" y1="25.5" x2="15" y2="25.5" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />

      {/* Ground shadow */}
      <ellipse cx="32" cy="52.5" rx="23" ry="2.6" fill="#0F172A" opacity="0.14" />

      {/* Rear Wheel */}
      <circle cx="15.5" cy="42.5" r="9.5" fill="#1E293B" />
      <circle cx="15.5" cy="42.5" r="5.6" fill="#E2E8F0" />
      <circle cx="15.5" cy="42.5" r="2.2" fill="#475569" />
      {/* Spokes */}
      <line x1="15.5" y1="37" x2="15.5" y2="48" stroke="#64748B" strokeWidth="0.9" />
      <line x1="10" y1="42.5" x2="21" y2="42.5" stroke="#64748B" strokeWidth="0.9" />

      {/* Front Wheel */}
      <circle cx="48.5" cy="42.5" r="9.5" fill="#1E293B" />
      <circle cx="48.5" cy="42.5" r="5.6" fill="#E2E8F0" />
      <circle cx="48.5" cy="42.5" r="2.2" fill="#475569" />
      {/* Spokes */}
      <line x1="48.5" y1="37" x2="48.5" y2="48" stroke="#64748B" strokeWidth="0.9" />
      <line x1="43" y1="42.5" x2="54" y2="42.5" stroke="#64748B" strokeWidth="0.9" />

      {/* Knobby treads hint */}
      <circle cx="15.5" cy="42.5" r="9.5" stroke="#0F172A" strokeWidth="1.6" strokeDasharray="3 2.8" />
      <circle cx="48.5" cy="42.5" r="9.5" stroke="#0F172A" strokeWidth="1.6" strokeDasharray="3 2.8" />

      {/* Exhaust Pipe */}
      <path d="M12 31.5L26 39.5" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M12 31.5L26 39.5" stroke="#CBD5E1" strokeWidth="1.4" strokeLinecap="round" />

      {/* Engine Block & Bash Plate */}
      <rect x="24" y="34.5" width="13.5" height="9.5" rx="2.5" fill="#334155" />
      <path d="M23 44H39.5L41.5 41.5H23V44Z" fill="#94A3B8" />
      <circle cx="29" cy="39.5" r="2.2" fill="#64748B" />

      {/* Frame & Front Fork */}
      <path d="M15.5 42.5L27 33L42 22.5" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="42" y1="22.5" x2="48.5" y2="42.5" stroke="#CBD5E1" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="43.5" y1="27" x2="46.2" y2="35.5" stroke="#0F172A" strokeWidth="3.4" strokeLinecap="round" />

      {/* Saddle & Tail */}
      <path d="M13 29.5H25.5L29 33H16L13 29.5Z" fill="#0F172A" />
      <path d="M12 29.5L23 26.5L26 29.5H12Z" fill="#E32636" />

      {/* Sculpted Fuel Tank (Adventure Coral Red) */}
      <path
        d="M25 32.5L28 24.5C29.5 22.2 35.8 21.6 39.8 24.2L44 27.5L38 35.5L25 32.5Z"
        fill="#E32636"
        stroke="#991B1B"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M31 25.5L39.5 27.5" stroke="#FEE2E2" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

      {/* Tall ADV Windscreen */}
      <path
        d="M42.5 22.5L47.5 13.5C49 14.5 50 16.2 49.5 19.5L45.5 23.5L42.5 22.5Z"
        fill="#BAE6FD"
        stroke="#0284C7"
        strokeWidth="1.3"
        strokeLinejoin="round"
        opacity="0.92"
      />

      {/* Signature Adventure Front Beak Fender & Headlight */}
      <path d="M43 24.5L55 27.2L45 29.8L43 24.5Z" fill="#E32636" stroke="#991B1B" strokeWidth="1" strokeLinejoin="round" />
      <circle cx="48.5" cy="24.2" r="2.1" fill="#FEF08A" stroke="#CA8A04" strokeWidth="0.9" />

      {/* High Handlebars & Handguards */}
      <path d="M39 17.5L42 22.5" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M35.5 17.5H41" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

export default function MemberAvatarContent({ member, size = 'md' }) {
  const iconSize = size === 'lg' ? 46 : 36
  if (member.logo === 'acoustic-guitar') {
    return <AcousticGuitarLogo size={iconSize} />
  }
  if (member.logo === 'adventure-bike') {
    return <AdventureBikeLogo size={iconSize + 2} />
  }
  return member.emoji
}
