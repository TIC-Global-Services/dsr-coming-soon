import localFont from "next/font/local";

export const AnthropicSans_Display = localFont({
  src: [
    {
      path: "./public/fonts/AnthropicSans-Display/AnthropicSans-Display-Regular-Static.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./public/fonts/AnthropicSans-Display/AnthropicSans-Display-Medium-Static.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./public/fonts/AnthropicSans-Display/AnthropicSans-Display-Semibold-Static.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./public/fonts/AnthropicSans-Display/AnthropicSans-Display-Bold-Static.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-anthropic-sans-display",
  display: "swap",
});

export const Funnel_Display = localFont({
  src: "./public/fonts/Funnel_Display/FunnelDisplay-VariableFont_wght.ttf",
  weight: "300 800",
  style: "normal",
  variable: "--font-funnel-display",
  display: "swap",
});
