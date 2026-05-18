"use client";

import { useLenis } from "@/hooks/useLenis";
import React from "react";

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useLenis();
  return <>{children}</>;
}
