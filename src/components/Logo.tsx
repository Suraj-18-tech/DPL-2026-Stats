import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6 20h12" />
      <path d="M14 20a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
      <path d="M14 4h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2" />
      <path d="m14 12-4-4" />
      <path d="M10 4H8a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2" />
      <path d="m10 12 4-4" />
    </svg>
  );
}
