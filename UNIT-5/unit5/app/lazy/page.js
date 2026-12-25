"use client";

import { lazy, Suspense } from "react";

const Profile = lazy(() => import("./Profile"));

export default function LazyPage() {
  return (
    <div>
      <h1>Lazy Loading</h1>

      <Suspense fallback={<p>Loading Profile...</p>}>
        <Profile />
      </Suspense>
    </div>
  );
}