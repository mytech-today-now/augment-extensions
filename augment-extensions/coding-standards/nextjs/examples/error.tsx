'use client';

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  void error;

  return (
    <section aria-labelledby="route-error-heading">
      <h2 id="route-error-heading">This page could not be loaded.</h2>
      <p role="alert">Try again. If the problem continues, contact support.</p>
      <button type="button" onClick={reset}>Try again</button>
    </section>
  );
}
