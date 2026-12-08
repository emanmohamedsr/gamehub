
// metacritic color mapping
const getMetacriticColor = (score: number) => {
if (!score) return "text-muted-foreground border-border";
if (score >= 75) return "text-green-500 border-green-500 bg-green-500/10";
if (score >= 50) return "text-yellow-500 border-yellow-500 bg-yellow-500/10";
return "text-red-500 border-red-500 bg-red-500/10";
};


// platform icons mapping
import {
    Monitor,        // PC / Windows
    Gamepad2,       // PlayStation, Xbox, Nintendo
    Apple,          // Mac / iOS
    Smartphone,     // Android
    Globe,          // Web
    Terminal,       // Linux
    HelpCircle,     // Fallback / Unknown
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
const platformIcons: Record<string, LucideIcon> = {
    pc: Monitor,
    playstation: Gamepad2,
    xbox: Gamepad2,
    nintendo: Gamepad2,
    mac: Apple,
    ios: Apple,
    android: Smartphone,
    web: Globe,
    linux: Terminal,
    unknown: HelpCircle,
}

export { getMetacriticColor, platformIcons };