import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/bots/")({
	component: RouteComponent,
});

function RouteComponent() {
	const [enabled, setEnabled] = useState(true);
	const [agentEnabled, setAgentEnabled] = useState(false);
	return (
		<div>
			<div className="p-6 w-full mx-auto">
				<div className="card bg-base-100 border border-base-200 shadow-none">
					<div className="card-body gap-4">
						{/* Name + Username */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="form-control">
								{/** biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
								<label className="label pt-0">
									<span className="label-text font-medium">Name</span>
								</label>
								<input
									type="text"
									placeholder="e.g. Code Review Bot"
									className="input input-bordered w-full"
								/>
							</div>

							<div className="form-control">
								{/** biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
								<label className="label pt-0">
									<span className="label-text font-medium">Username</span>
								</label>
								<input
									type="text"
									placeholder="Bot username on the Git platform"
									className="input input-bordered w-full"
								/>
							</div>
						</div>

						{/* System Prompt */}
						<div className="form-control">
							<div className="flex items-center justify-between flex-wrap gap-2 mb-1">
								{/** biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
								<label className="label-text font-medium">System Prompt</label>
								<div className="flex items-center gap-2">
									<span className="text-sm text-base-content/60">
										Load from template:
									</span>
									<select className="select select-bordered select-sm w-48">
										<option>-- Select a template --</option>
										<option>Code Review</option>
										<option>Security Audit</option>
										<option>Documentation</option>
									</select>
								</div>
							</div>
							<div className="flex flex-col">
								<textarea
									className="textarea textarea-bordered font-mono text-sm min-h-32 w-full"
									placeholder="System prompt for the AI bot..."
								/>
								{/** biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
								<label className="label">
									<span className="label-text-alt text-base-content/50">
										The system prompt instructs the AI how to behave during code
										reviews.
									</span>
								</label>
							</div>
						</div>

						{/* AI + Git Integration */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="form-control">
								{/** biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
								<label className="label pt-0">
									<span className="label-text font-medium">AI Integration</span>
								</label>
								<select className="select select-bordered w-full">
									<option value="">Select an AI integration...</option>
									<option>OpenAI GPT-4</option>
									<option>Claude</option>
									<option>Gemini</option>
								</select>
							</div>

							<div className="form-control">
								{/** biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
								<label className="label pt-0">
									<span className="label-text font-medium">
										Git Integration
									</span>
								</label>
								<select className="select select-bordered w-full">
									<option value="">Select a Git integration...</option>
									<option>GitHub</option>
									<option>GitLab</option>
									<option>Bitbucket</option>
								</select>
							</div>
						</div>

						<div className="divider my-1" />

						{/* Toggles */}
						<div className="grid grid-cols-2 gap-4">
							<div className="form-control">
								<label className="label cursor-pointer justify-start gap-3">
									<input
										type="checkbox"
										className="toggle toggle-primary"
										checked={enabled}
										onChange={(e) => setEnabled(e.target.checked)}
									/>
									<span className="label-text">Enabled</span>
								</label>
							</div>

							<div className="form-control">
								<label className="label cursor-pointer justify-start gap-3">
									<input
										type="checkbox"
										className="toggle toggle-primary"
										checked={agentEnabled}
										onChange={(e) => setAgentEnabled(e.target.checked)}
									/>
									<span className="label-text">Agent Enabled</span>
								</label>
							</div>
						</div>

						{/* Actions */}
						<div className="flex gap-2 mt-2">
							<button className="btn btn-primary" type="button">
								{/** biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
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
							<button
								className="btn btn-ghost border border-base-300"
								type="button"
							>
								{/** biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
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
		</div>
	);
}
