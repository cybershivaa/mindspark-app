import type { Achievement } from "./types";
import { BadgeCheck } from "lucide-react";

export const achievements: Achievement[] = [
    {
        id: "first-check-in",
        name: "First Check-in",
        description: "You've taken the first step by logging your mood. Keep it up!",
        icon: BadgeCheck,
    },
    // Future badges can be added here
];
