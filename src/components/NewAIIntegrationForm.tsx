// NewAIIntegrationForm.tsx
import { useState } from "react";

export default function NewAIIntegrationForm() {
	const [form, setForm] = useState({
		name: "",
		providerType: "",
		apiUrl: "",
		apiKey: "",
		apiVersion: "",
		model: "",
		maxTokens: 4096,
		maxDiffCharsPerChunk: 120000,
		maxDiffChunks: 8,
		retryTruncatedChars: 60000,
	});

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
	) => {
		const { name, value, type } = e.target;
		setForm((prev) => ({
			...prev,
			[name]: type === "number" ? Number(value) : value,
		}));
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
								placeholder="e.g. My OpenAI Integration"
								className="input input-bordered w-full"
								value={form.name}
								onChange={handleChange}
							/>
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
								<option value="">Select a provider...</option>
								<option>OpenAI</option>
								<option>Anthropic</option>
								<option>Google Gemini</option>
								<option>Azure OpenAI</option>
								<option>Mistral</option>
							</select>
						</div>
					</div>

					{/* Row 2: API URL + API Key */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">API URL</span>
							</label>
							<input
								type="text"
								name="apiUrl"
								placeholder="e.g. https://api.openai.com"
								className="input input-bordered w-full"
								value={form.apiUrl}
								onChange={handleChange}
							/>
						</div>

						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">API Key</span>
							</label>
							<input
								type="text"
								name="apiKey"
								placeholder="Enter API key"
								className="input input-bordered w-full"
								value={form.apiKey}
								onChange={handleChange}
							/>
						</div>
					</div>

					{/* Row 3: API Version + Model */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">API Version</span>
							</label>
							<input
								type="text"
								name="apiVersion"
								placeholder="e.g. 2024-02-15-preview (optional)"
								className="input input-bordered w-full"
								value={form.apiVersion}
								onChange={handleChange}
							/>
						</div>

						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">Model</span>
							</label>
							<input
								type="text"
								name="model"
								placeholder="e.g. gpt-4o, claude-sonnet-4-6"
								className="input input-bordered w-full"
								value={form.model}
								onChange={handleChange}
							/>
						</div>
					</div>

					{/* Row 4: Number inputs (4 columns) */}
					<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">Max Tokens</span>
							</label>
							<input
								type="number"
								name="maxTokens"
								className="input input-bordered w-full"
								value={form.maxTokens}
								onChange={handleChange}
								min={1}
							/>
						</div>

						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">
									Max Diff Chars/Chunk
								</span>
							</label>
							<input
								type="number"
								name="maxDiffCharsPerChunk"
								className="input input-bordered w-full"
								value={form.maxDiffCharsPerChunk}
								onChange={handleChange}
								min={1}
							/>
						</div>

						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">Max Diff Chunks</span>
							</label>
							<input
								type="number"
								name="maxDiffChunks"
								className="input input-bordered w-full"
								value={form.maxDiffChunks}
								onChange={handleChange}
								min={1}
							/>
						</div>

						<div className="form-control">
							<label className="label pt-0">
								<span className="label-text font-medium">
									Retry Truncated Chars
								</span>
							</label>
							<input
								type="number"
								name="retryTruncatedChars"
								className="input input-bordered w-full"
								value={form.retryTruncatedChars}
								onChange={handleChange}
								min={1}
							/>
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
