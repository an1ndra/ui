/** biome-ignore-all lint/a11y/useValidAnchor: <explanation> */
/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
import {
	Home,
	CheckSquare,
	Calendar,
	BarChart3,
	Users,
	Settings,
	HelpCircle,
	LogOut,
} from "lucide-react";

export default function Sidebar() {
	return (
		<div className="w-72 min-h-screen bg-base-100 border-r border-base-300 flex flex-col">
			{/* Logo */}
			<div className="p-6 flex items-center gap-3 border-b border-base-300">
				<div className="w-10 h-10 bg-success rounded-2xl flex items-center justify-center">
					<span className="text-white text-3xl font-bold">♡</span>{" "}
					{/* You can replace with your logo */}
				</div>
				<h1 className="text-2xl font-semibold text-base-content">Donezo</h1>
			</div>

			{/* MENU Section */}
			<div className="px-4 py-6">
				<p className="text-xs font-medium text-base-content/60 mb-3 px-4">
					MENU
				</p>

				<ul className="menu menu-lg bg-base-100 w-full rounded-box">
					<li>
						<a className="active bg-success text-success-content font-medium">
							<Home size={20} />
							Dashboard
						</a>
					</li>
					<li>
						<a>
							<CheckSquare size={20} />
							Tasks
							<span className="badge badge-success badge-sm ml-auto">12+</span>
						</a>
					</li>
					<li>
						<a>
							<Calendar size={20} />
							Calendar
						</a>
					</li>
					<li>
						<a>
							<BarChart3 size={20} />
							Analytics
						</a>
					</li>
					<li>
						<a>
							<Users size={20} />
							Team
						</a>
					</li>
				</ul>
			</div>

			{/* GENERAL Section */}
			<div className="mt-auto px-4 py-6 border-t border-base-300">
				<p className="text-xs font-medium text-base-content/60 mb-3 px-4">
					GENERAL
				</p>

				<ul className="menu menu-lg bg-base-100 w-full rounded-box">
					<li>
						<a>
							<Settings size={20} />
							Settings
						</a>
					</li>
					<li>
						<a>
							<HelpCircle size={20} />
							Help
						</a>
					</li>
					<li>
						<a>
							<LogOut size={20} />
							Logout
						</a>
					</li>
				</ul>
			</div>

			{/* Mobile App Promo */}
			<div className="p-4 mt-4">
				<div className="bg-gradient-to-br from-emerald-900 to-emerald-950 rounded-3xl p-6 text-white relative overflow-hidden">
					<div className="relative z-10">
						<div className="w-8 h-8 bg-white/10 rounded-2xl flex items-center justify-center mb-4">
							<span className="text-xl">📱</span>
						</div>

						<h3 className="text-lg font-semibold mb-1">
							Download our
							<br />
							Mobile App
						</h3>
						<p className="text-emerald-300 text-sm mb-6">
							Get easy in another way
						</p>

						<button className="btn btn-success btn-block rounded-2xl text-white font-medium">
							Download
						</button>
					</div>

					{/* Decorative background */}
					<div className="absolute bottom-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full -translate-y-10 translate-x-10 blur-3xl" />
				</div>
			</div>
		</div>
	);
}
