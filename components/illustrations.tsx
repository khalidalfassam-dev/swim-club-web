export function PoolHero() {
  return (
    <div className="hero">
      <svg role="img" aria-label="A child swimming happily in a pool" viewBox="0 0 350 150">
        <circle cx="292" cy="40" r="22" fill="#F6C35B" />
        <path d="M262 40h-10M332 40h-10M292 10v-8M292 78v-8" stroke="#F6C35B" strokeWidth="4" strokeLinecap="round" />
        <path d="M0 84c30 0 30-10 58-10s30 10 58 10 30-10 58-10 30 10 58 10 30-10 58-10 30 10 60 10v66H0z" fill="#9FD8D5" />
        <circle cx="78" cy="104" r="18" fill="none" stroke="#F08A64" strokeWidth="11" />
        <circle cx="78" cy="104" r="18" fill="none" stroke="#FFFFFF" strokeWidth="11" strokeDasharray="9 19" />
        <path d="M186 92c6-14 14-24 26-30" stroke="#A86A45" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="214" cy="60" r="7" fill="#A86A45" />
        <circle cx="166" cy="92" r="20" fill="#A86A45" />
        <path d="M146 90a20 20 0 0 1 40 0z" fill="#F08A64" />
        <circle cx="159" cy="95" r="5" fill="#CDEFF2" stroke="#1D2B36" strokeWidth="2.5" />
        <circle cx="174" cy="95" r="5" fill="#CDEFF2" stroke="#1D2B36" strokeWidth="2.5" />
        <path d="M161 104c3 3 8 3 11 0" stroke="#1D2B36" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="228" cy="50" r="3" fill="#FFFFFF" /><circle cx="236" cy="62" r="2.5" fill="#FFFFFF" /><circle cx="222" cy="40" r="2" fill="#FFFFFF" />
        <path d="M0 108c30 0 30-9 58-9s30 9 58 9 30-9 58-9 30 9 58 9 30-9 58-9 30 9 60 9v42H0z" fill="#3FA3A6" />
        <path d="M0 130c30 0 30-8 58-8s30 8 58 8 30-8 58-8 30 8 58 8 30-8 58-8 30 8 60 8v20H0z" fill="#0E6670" />
      </svg>
    </div>
  );
}

export function EmptyRing() {
  return (
    <svg aria-hidden="true" width="96" height="96" viewBox="0 0 96 96">
      <circle cx="48" cy="48" r="46" fill="#DDF0EF" />
      <circle cx="48" cy="44" r="20" fill="none" stroke="#F08A64" strokeWidth="12" />
      <circle cx="48" cy="44" r="20" fill="none" stroke="#FFFFFF" strokeWidth="12" strokeDasharray="10 21" />
      <path d="M12 72c6 0 6-4 12-4s6 4 12 4 6-4 12-4 6 4 12 4 6-4 12-4 6 4 12 4" stroke="#3FA3A6" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Spinner() {
  return (
    <svg className="spinner" aria-hidden="true" width="96" height="96" viewBox="0 0 96 96">
      <circle cx="48" cy="48" r="38" fill="none" stroke="#DDF0EF" strokeWidth="10" />
      <circle className="arc" cx="48" cy="48" r="38" fill="none" stroke="#0E6670" strokeWidth="10" strokeLinecap="round" strokeDasharray="70 170" />
    </svg>
  );
}

export function SuccessBurst() {
  return (
    <svg role="img" aria-label="Success" width="150" height="130" viewBox="0 0 150 130">
      <rect x="18" y="16" width="9" height="9" rx="2" fill="#F08A64" transform="rotate(20 22 20)" />
      <rect x="122" y="22" width="8" height="8" rx="2" fill="#F6C35B" transform="rotate(-15 126 26)" />
      <circle cx="132" cy="70" r="5" fill="#F08A64" /><circle cx="16" cy="66" r="4" fill="#F6C35B" /><circle cx="108" cy="10" r="3.5" fill="#3FA3A6" />
      <circle cx="75" cy="58" r="50" fill="#DDF0EF" /><circle cx="75" cy="58" r="36" fill="#0E6670" />
      <path d="M58 59l11 11 23-24" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M20 118c9 0 9-6 18-6s9 6 18 6 9-6 18-6 9 6 18 6 9-6 18-6 9 6 18 6" stroke="#3FA3A6" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
