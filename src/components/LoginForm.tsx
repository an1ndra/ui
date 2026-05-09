export default function LoginForm() {
	return (
		<div className="card w-1/5 content-center mt-20">
			<form className="flex flex-col gap-5">
				<h1>Login Form</h1>
				<input
					type="email"
					className="input w-full"
					placeholder="name@mail.com"
				/>
				<input
					type="password"
					className="input w-full"
					placeholder="password"
				/>
				<button type="submit" className="btn">
					Login
				</button>
			</form>
		</div>
	);
}
