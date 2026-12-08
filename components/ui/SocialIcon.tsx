import type { SVGProps } from "react";

type SocialIconProps = SVGProps<SVGSVGElement> & {
  name: string;
};

export function SocialIcon({ name, ...props }: SocialIconProps) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
        <rect
          x="3.2"
          y="3.2"
          width="17.6"
          height="17.6"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle
          cx="12"
          cy="12"
          r="4.1"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="17.45" cy="6.55" r="1.1" fill="currentColor" />
      </svg>
    );
  }

  if (name === "snapchat") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
        <path
          d="M12 3.1c-3.12 0-5.38 2.34-5.38 5.42v1.94c0 .72-.28 1.23-.92 1.69l-1.12.8c-.42.3-.48.86-.1 1.2l1.94 1.04c.3.16.44.48.35.82l-.38 1.37c-.1.38.18.76.58.76.75 0 1.42.2 1.92.78.39.46 1.03.67 1.72.5.37-.09.72-.09 1.08 0 .69.17 1.33-.04 1.72-.5.5-.58 1.17-.78 1.92-.78.4 0 .68-.38.58-.76l-.38-1.37c-.09-.34.05-.66.35-.82l1.94-1.04c.38-.34.32-.9-.1-1.2l-1.12-.8c-.64-.46-.92-.97-.92-1.69V8.52c0-3.08-2.26-5.42-5.38-5.42Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M12 5.55c1.56 0 2.62 1.22 2.62 2.97v1.94c0 1.2.52 2.08 1.5 2.78"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity=".55"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M13.6 3.5v10.1a4.35 4.35 0 1 1-3.25-4.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.6 3.5c.4 2.76 2.12 4.48 4.9 4.76"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
