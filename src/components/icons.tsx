import type { SVGProps } from "react";

export function GrooveFinderLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M10 9V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      <path d="M12 17a2 2 0 0 1-2-2v-2" />
      <path d="M14 15.5a2.5 2.5 0 0 0-5 0V17a2 2 0 0 0 2 2h1" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}
