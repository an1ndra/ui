import { createFileRoute } from "@tanstack/react-router";
import NewGitIntegrationForm from "#/components/NewGitIntegrationForm";

export const Route = createFileRoute("/git/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <NewGitIntegrationForm />
    </>
  );
}
