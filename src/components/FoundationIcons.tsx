// src/components/FoundationIcons.tsx

import {
  Target,
  UsersRound,
  HeartPulse,
  HandHeart,
  Heart,
  MapPin,
  Mail,
  Phone,
  UserRound,
  ArrowRight,
  UserStar,
} from "lucide-react";
import React from "react";

const foundationIconsMap = {
  mission: Target,
  youth: UserStar,
  health: HeartPulse,
  poverty: HandHeart,
  support: Heart,
  location: MapPin,
  email: Mail,
  phone: Phone,
  leadership: UserRound,
  arrow: ArrowRight,
};

export const LucideIcon = ({
  iconName,
  scale = 1,
}: {
  iconName: keyof typeof foundationIconsMap;
  scale?: number;
}) => {
  return React.createElement(foundationIconsMap[iconName], {
    size: 24 * scale,
    strokeWidth: 2.5,
  });
};
