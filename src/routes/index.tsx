import { createFileRoute } from "@tanstack/react-router";
import AddBot from "#/components/bashboard/AddBot";
import LoginForm from "#/components/LoginForm";

export const Route = createFileRoute("/")({
	notFoundComponent: () => {
		return <p>404 Not found</p>;
	},
	component: Home,
});

function Home() {
	return (
		<div className="flex justify-center items-center">
			<LoginForm />
		</div>
	);
}
