import { ArrowUpRight, PlusIcon } from "lucide-react";

export default function AddBot() {
	return (
		<div>
			<div className="bg-[#3C3489] border-2 border-dashed border-[#7F77DD] rounded-xl p-4 flex items-center justify-between cursor-pointer hover:opacity-90">
				<div>
					<p className="text-[#AFA9EC] text-sm">Add new bot</p>
					<p className="text-[#CECBF6] text-sm mt-1 flex items-center gap-1">
						Create a bot <ArrowUpRight size={12} />
					</p>
				</div>
				<div className="w-10 h-10 rounded-full border-2 border-dashed border-[#7F77DD] flex items-center justify-center">
					<PlusIcon size={24} />
				</div>
			</div>
		</div>
	);
}
