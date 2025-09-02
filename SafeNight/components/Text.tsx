import React from "react";
import { Text as RNText, TextProps, StyleSheet } from "react-native";

interface Props extends TextProps {
  children: React.ReactNode;
  weight?: "regular" | "bold" | "semibold"; 
}

export default function Text({ children, weight = "regular", style, ...props }: Props) {
  return (
    <RNText
      {...props}
      style={[
        {
          fontFamily:
            weight === "bold"
              ? "Inter_700Bold"
              : weight === "semibold"
              ? "Inter_600SemiBold"
              : "Inter_400Regular",
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}
