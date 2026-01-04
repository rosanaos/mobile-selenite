import { createStyles } from "@/styles/global";
import { useTheme } from "@/theme/useTheme";
import { useMemo } from "react";
import { View } from "react-native";

export default function Separator({ option = 1 }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const selectedStyle =
    option === 1 ? styles.separator : styles.separatorSecondary;

  return <View style={selectedStyle} />;
}
