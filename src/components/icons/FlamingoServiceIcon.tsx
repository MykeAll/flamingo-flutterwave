import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import type { FlamingoServiceIconName } from "./serviceIcons";

type FlamingoServiceIconProps = {
  name: FlamingoServiceIconName;
  size?: number;
  color?: string;
};

const ICONS: Record<
  FlamingoServiceIconName,
  React.ComponentProps<typeof MaterialCommunityIcons>["name"]
> = {
  venue: "domain",

  canopies: "tent",

  chairs: "chair-rolling",

  tables: "table-furniture",

  catering: "silverware-fork-knife",

  sound: "music",

  entertainment: "microphone",

  decoration: "party-popper",

  lighting: "lightbulb-on-outline",

  photography: "camera-outline",

  videography: "video-outline",

  power: "flash-outline",

  security: "shield-check-outline",

  ushers: "account-group-outline",

  logistics: "truck-delivery-outline",
};

export default function FlamingoServiceIcon({
  name,
  size = 24,
  color = "#B60152",
}: FlamingoServiceIconProps) {
  return (
    <MaterialCommunityIcons name={ICONS[name]} size={size} color={color} />
  );
}
