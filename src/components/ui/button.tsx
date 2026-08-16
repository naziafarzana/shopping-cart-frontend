import React from "react";
import { ShoppingCart } from "lucide-react";




interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "danger" | "secondary" | "cart"| "icon";
  "aria-label"?: string;
  fullWidth?: boolean;
}





const variantStyles: Record<string, string> = {
  primary:
    "bg-black text-white hover:bg-gray-800",

  danger:
    "bg-red-500 text-white hover:bg-red-600",

  secondary:
    "bg-gray-100 text-black hover:bg-gray-200",

  cart:
    "bg-yellow-400 text-black hover:bg-yellow-500 shadow-md",

  icon:
    "bg-gray-100 text-black hover:bg-gray-200 w-7 h-7 !px-0 !py-0 text-base font-bold",

};






export function Button({
  label,
  onClick,
  variant = "primary",
  fullWidth = false,
  ...rest
}: ButtonProps) {





  return (
    <button
      onClick={onClick}
      className={`px-4 py-3 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 ${
        variantStyles[variant]
      }
        ${fullWidth ? "w-full" : ""}

        px-5
        py-3
        rounded-xl
        font-semibold
        text-base

        flex
        items-center
        justify-center
        gap-2

        transition-all
        duration-200

        ${variantStyles[variant]}
      `}
      {...rest}
    >
      {variant === "cart" && (
        <ShoppingCart size={16} />
      )}

      {label}
    </button>
  );
}