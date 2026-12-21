import { Suspense } from "react";
import { WordDrills } from "./view";
export const metadata = { title: "Article & plural trainer" };
export default function Page() {
  return (
    <Suspense>
      <WordDrills />
    </Suspense>
  );
}
