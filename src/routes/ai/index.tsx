import { createFileRoute } from "@tanstack/react-router";
import NewAIIntegrationForm from "#/components/NewAIIntegrationForm";

export const Route = createFileRoute("/ai/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			<NewAIIntegrationForm />
		</div>
	);
}
