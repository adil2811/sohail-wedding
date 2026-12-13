import Invitation from "./invitation";
import { Suspense } from "react";

export default function Home() {
  return (
    <Suspense fallback={null}>
      <Invitation />
    </Suspense>
  );
}
