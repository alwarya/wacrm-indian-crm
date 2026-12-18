import Image from "next/image";

export type KakajiPose = "happy" | "namaste" | "support" | "thumbsup" | "wave";

const POSE_SRC: Record<KakajiPose, string> = {
  happy: "/brand/kakaji/happy.png",
  namaste: "/brand/kakaji/namaste.png",
  support: "/brand/kakaji/support.png",
  thumbsup: "/brand/kakaji/thumbsup.png",
  wave: "/brand/kakaji/wave.png",
};

const SIZE_MAP = {
  xs: { px: 28, cls: "size-7" },
  sm: { px: 36, cls: "size-9" },
  md: { px: 44, cls: "size-11" },
  lg: { px: 72, cls: "size-[72px]" },
  xl: { px: 112, cls: "size-28" },
  "2xl": { px: 144, cls: "size-36" },
} as const;

/**
 * Official 3D Kakaji mascot avatar used across FolloUp's public pages,
 * Ask Kakaji chat widget, SkillUp lessons, and /kakaji.
 */
export function KakajiAvatar({
  pose = "wave",
  size = "md",
  alt = "",
  className = "",
}: {
  pose?: KakajiPose;
  size?: keyof typeof SIZE_MAP;
  alt?: string;
  className?: string;
}) {
  const { px, cls } = SIZE_MAP[size];

  return (
    <Image
      src={POSE_SRC[pose]}
      alt={alt}
      width={px}
      height={px}
      className={`shrink-0 object-contain drop-shadow-sm ${cls} ${className}`}
    />
  );
}
