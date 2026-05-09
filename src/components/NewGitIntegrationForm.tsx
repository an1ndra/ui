// NewGitIntegrationForm.tsx
/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
/** biome-ignore-all lint/a11y/noLabelWithoutControl: <explanation> */
import { useState } from "react";

export default function NewGitIntegrationForm() {
	const [form, setForm] = useState({
		name: "",
		providerType: "GITEA",
		url: "",
		token: "",
	});

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
	) => {
		setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
	};

	return (
		<div className="p-6 w-full mx-auto">
			<div className="card bg-base-100 border border-base-200 shadow-none">
				<div className="card-body gap-4">
					{/* Row 1: Name + Provider Type */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">Name</span>
							</label>
							<input
								type="text"
								name="name"
								placeholder="e.g. My Gitea Server"
								className="input input-bordered w-full"
								value={form.name}
								onChange={handleChange}
							/>
							<label className="label pb-0">
								<span className="label-text-alt text-base-content/50">
									A friendly name to identify this integration.
								</span>
							</label>
						</div>

						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">Provider Type</span>
							</label>
							<select
								name="providerType"
								className="select select-bordered w-full"
								value={form.providerType}
								onChange={handleChange}
							>
								<option>GITEA</option>
								<option>GitHub</option>
								<option>GitLab</option>
								<option>Bitbucket</option>
								<option>Azure DevOps</option>
							</select>
							<label className="label pb-0">
								<span className="label-text-alt text-base-content/50">
									The Git hosting platform you want to connect to.
								</span>
							</label>
						</div>
					</div>

					{/* Row 2: URL + Token */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">URL</span>
							</label>
							<input
								type="text"
								name="url"
								placeholder="e.g. https://gitea.example.com"
								className="input input-bordered w-full"
								value={form.url}
								onChange={handleChange}
							/>
							<label className="label pb-0">
								<span className="label-text-alt text-base-content/50">
									The base URL of your Gitea instance (e.g.
									https://gitea.example.com).
								</span>
							</label>
						</div>

						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">Token</span>
							</label>
							<input
								type="text"
								name="token"
								placeholder="Enter access token"
								className="input input-bordered w-full"
								value={form.token}
								onChange={handleChange}
							/>
							<label className="label pb-0">
								<span className="label-text-alt text-base-content/50">
									A Gitea access token with repository read/write permissions.
								</span>
							</label>
						</div>
					</div>

					{/* Actions */}
					<div className="flex gap-2 mt-2">
						<button className="btn btn-primary">
							<svg
								className="w-4 h-4"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2.5"
							>
								<polyline points="20 6 9 17 4 12" />
							</svg>
							Save
						</button>
						<button className="btn btn-ghost border border-base-300">
							<svg
								className="w-4 h-4"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2.5"
							>
								<line x1="18" y1="6" x2="6" y2="18" />
								<line x1="6" y1="6" x2="18" y2="18" />
							</svg>
							Cancel
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
