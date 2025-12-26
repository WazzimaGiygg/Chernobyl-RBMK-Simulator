import type { SVGProps } from "react";

export function NuclearIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M12 22a8 8 0 0 0 8-8h-4a4 4 0 0 1-4 4V12a4 4 0 0 1 4-4h4a8 8 0 0 0-16 0h4a4 4 0 0 1 4 4v10Z" />
    </svg>
  );
}

export function RadiationIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
        viewBox="0 0 256 256"
        fill="currentColor"
        {...props}
    >
        <path d="M176,216a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,216Zm-48-96a56,56,0,1,0-56-56A56.06,56.06,0,0,0,72,120Zm0-96A40,40,0,1,1,88,64,40,40,0,0,1,128,24Zm84.49,158.49L179.31,149.3a144.5,144.5,0,0,0,29.39-44.82l15.54,5.18a160.47,160.47,0,0,1-32.53,49.85A8,8,0,0,1,212.49,182.49ZM67.31,149.3,34.14,182.49a8,8,0,1,1-10.63-12l33.17-33.17a144.5,144.5,0,0,0,29.39,44.82l-15.55,5.18A160.47,160.47,0,0,1,38.18,136.47ZM128,152a88.1,88.1,0,0,0-88,88,8,8,0,0,0,16,0,72.08,72.08,0,0,1,72-72,8,8,0,0,0,0-16Z"/>
    </svg>
  );
}

export function TurbineIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M12 2v4" />
      <path d="M12 18v4" />
      <path d="M22 12h-4" />
      <path d="M6 12H2" />
      <path d="m19.07 4.93-3.53 3.53" />
      <path d="m8.46 15.54-3.53 3.53" />
      <path d="m19.07 19.07-3.53-3.53" />
      <path d="m8.46 8.46-3.53-3.53" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
