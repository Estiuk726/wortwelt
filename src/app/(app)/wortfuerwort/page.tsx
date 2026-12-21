import { Suspense } from "react";
import { WortFuerWortView } from "./view";
export const metadata = { title: "Wort für Wort" };
export default function Page() {
  return (
    <Suspense>
      <WortFuerWortView />
    </Suspense>
  );
}
