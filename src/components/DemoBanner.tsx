export default function DemoBanner() {
  return (
    <div className="bg-teal-900/30 border-b border-teal-800/40 text-teal-200 text-xs text-center py-2 px-4">
      <span className="font-semibold">[DEMO]</span> This is a fictional medical
      practice site built as a portfolio piece by{" "}
      <a
        href="https://smve.cloud"
        className="underline hover:text-teal-100 transition-colors"
        target="_blank"
        rel="noopener noreferrer"
      >
        SMVE Web Dev
      </a>
      . No real medical services or providers are represented here.
    </div>
  );
}
