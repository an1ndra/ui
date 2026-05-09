import type { LucideIcon } from "lucide-react";

interface StatCardProps {
	title: string;
	value: number | string;
	icon: LucideIcon;
	bgColor?: string;
	titleColor?: string;
	numberColor?: string;
	iconColor?: string;
}

export default function StatCard({
	title,
	value,
	icon: Icon,
	bgColor = "#3b82f6",
	titleColor = "#ffffff",
	numberColor = "#ffffff",
	iconColor = "#ffffff",
}: StatCardProps) {
	return (
		<div
			className="flex flex-row items-center justify-between rounded-xl px-5 py-4 w-64"
			style={{ backgroundColor: bgColor }}
		>
			<div className="flex flex-col gap-1">
				<span className="text-sm font-medium" style={{ color: titleColor }}>
					{title}
				</span>
				<span
					className="text-4xl font-bold leading-none"
					style={{ color: numberColor }}
				>
					{value}
				</span>
			</div>
			<div style={{ color: iconColor, opacity: 0.6 }}>
				<Icon size={52} strokeWidth={1.2} />
			</div>
		</div>
	);
}
