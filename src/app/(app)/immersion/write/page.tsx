import { Suspense } from "react";
import { WritingStudio } from "./view";
export const metadata = { title: "Writing studio" };
export default function Page() {
  return (
    <Suspense>
      <WritingStudio />
    </Suspense>
  );
}
