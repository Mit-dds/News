// app/error.tsx
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h1>500 - Something went wrong!😵‍💫</h1>
      <button onClick={() => reset()}>Try Again</button>
    </div>
  );
}
