import { Suspense } from "react";
import { VocabularyView } from "./view";
export const metadata = { title: "Vocabulary" };
export default function Page() {
  return (
    <Suspense>
      <VocabularyView />
    </Suspense>
  );
}
