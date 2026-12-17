import type { ReactNode } from "react";

export interface ArrowProps {
  diagonal?: boolean;
}

export interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  light?: boolean;
  outline?: boolean;
}

export interface ContentHeadingProps {
  label: string;
  title: ReactNode;
  text?: string;
}

export interface RevealProps {
  children: ReactNode;
  className?: string;
}

export interface Testimonial {
  text: string;
  name: string;
  type: string;
}

export type ContactFormState = "idle" | "success" | "error";
