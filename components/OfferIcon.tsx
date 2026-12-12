// Offer card icons. The client picks one by name in Tina (field "Ikona"); new icons = code.
const icons: Record<string, React.ReactNode> = {
  chat: (
    <>
      <path d="M8 10h32v22H22l-8 7v-7H8z" />
      <path d="M15 19h18M15 25h11" />
    </>
  ),
  coffee: (
    <>
      <path d="M10 20h24v8a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" />
      <path d="M34 22h3a4 4 0 0 1 0 8h-4M8 42h30M17 8c-2 3 2 5 0 8M24 8c-2 3 2 5 0 8" />
    </>
  ),
  program: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path d="M24 7v34M7 24h34" />
      <circle cx="24" cy="24" r="4" />
    </>
  ),
  house: (
    <>
      <path d="M6 40 24 10l18 30z" />
      <path d="M15 40V28h18v12M24 28v12" />
    </>
  ),
};

export default function OfferIcon({ name }: { name: string }) {
  return (
    <svg className="card-icon" viewBox="0 0 48 48" aria-hidden="true">
      {icons[name] ?? icons.chat}
    </svg>
  );
}
