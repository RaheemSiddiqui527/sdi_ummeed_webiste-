"use client";

import { Button } from "@/components/ui/Button";

export function OpenRegistrationButton({
  children,
  variant = "primary",
  size = "md",
  className,
}) {
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent("sdi:open-registration"))}
    >
      {children}
    </Button>
  );
}
