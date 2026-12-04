// Mockups ordinateur + smartphone en CSS pur. Le contenu (capture réelle ou couverture provisoire)
// se passe en `desktop` et `mobile`.
export default function DeviceMockups({
  desktop,
  mobile,
}: {
  desktop: React.ReactNode;
  mobile: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="mx-auto w-[88%] md:w-[82%]">
        <div className="overflow-hidden rounded-t-xl border border-line bg-panel p-2 pb-0 sm:p-3 sm:pb-0">
          <div className="aspect-[16/10] overflow-hidden rounded-t-md bg-base">{desktop}</div>
        </div>
        <div className="mx-auto h-3 rounded-b-xl border border-t-0 border-line bg-panel sm:h-4" />
        <div className="mx-auto h-1 w-1/3 rounded-b-full bg-line" />
      </div>

      <div className="absolute -bottom-6 right-0 w-[26%] min-w-[96px] max-w-[190px] md:right-[2%]">
        <div className="rounded-[1.4rem] border border-line bg-panel p-1.5 shadow-2xl shadow-black/40 sm:rounded-[1.8rem] sm:p-2">
          <div className="aspect-[9/19] overflow-hidden rounded-[1.1rem] bg-base sm:rounded-[1.4rem]">{mobile}</div>
        </div>
      </div>
    </div>
  );
}
