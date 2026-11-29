import { TrovixLoader, SectionLoader } from "./LoadingStates";

export function PageLoader({
  fullPage = false,
  portfolio = false,
}: {
  fullPage?: boolean;
  portfolio?: boolean;
}) {
  return (
    <div
      className={
        fullPage
          ? "page-loader page-loader--initial"
          : "page-loader page-loader--route"
      }
    >
      <TrovixLoader
        compact={!fullPage}
        label={
          fullPage ? "A little clarity is on its way." : "Loading this page…"
        }
      />
      {!fullPage && (
        <div className="container route-skeleton">
          <SectionLoader variant={portfolio ? "portfolio" : "text"} />
        </div>
      )}
    </div>
  );
}
