import React, { useState } from "react";
import api from "../api";

export default function Auth({ onLogin }) {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState(null);
	const [login, setLogin] = useState(false); // shows form
	const [signup, setSignup] = useState(false); // toggles Name field

	async function submit(e) {
		e.preventDefault();
		try {
			if (signup) {
				await api.createUser({
					name,
					email,
					password,
				});
				onLogin({ name });
			} else {
				let data = await api.fetchUser({
					email,
					password,
				});
				onLogin({ name: data?.user?.name });
			}
		} catch (err) {
			setError(err.message);
		}
	}

	const handleLoginFlag = () => {
		setSignup(false);
		setLogin(true);
		setEmail("");
		setName("");
		setPassword("");
	};

	const handleSignupFlag = () => {
		setSignup(true);
		setLogin(true);
		setEmail("");
		setName("");
		setPassword("");
	};

	const handleBack = () => {
		setSignup(false);
		setLogin(false);
		setError(null);
		setEmail("");
		setName("");
		setPassword("");
	};

	return (
		<div className="d-flex justify-content-center">
			{!login ? (
				<div className="card p-4 col-md-6 card-wire">
					<h3 className="mb-3 text-center">Sign up or Login</h3>

					<button
						className="btn btn-outline-secondary w-100 mb-3"
						onClick={handleSignupFlag}
					>
						<i className="bi bi-google"></i> Sign up with Google Email
					</button>

					<button
						className="btn btn-outline-secondary w-100 mb-3"
						onClick={handleLoginFlag}
					>
						Already have an account? Log in
					</button>
				</div>
			) : (
				<form onSubmit={submit} className="p-3 border rounded col-md-6">
					<div
						className="d-flex align-items-center gap-2 mb-3"
						style={{ cursor: "pointer" }}
						onClick={handleBack}
					>
						← Back
					</div>

					{signup && (
						<div className="mb-3">
							<label className="form-label">Name</label>
							<input
								className="form-control"
								type="text"
								required
								value={name}
								onChange={(e) => setName(e.target.value)}
							/>
						</div>
					)}

					<div className="mb-3">
						<label className="form-label">Email</label>
						<input
							className="form-control"
							type="email"
							required
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						/>
					</div>

					<div className="mb-3">
						<label className="form-label">Password</label>
						<input
							className="form-control"
							type="password"
							required
							value={password}
							onChange={(e) => setPassword(e.target.value)}
						/>
					</div>

					<button className="btn btn-primary w-100" type="submit">
						{signup ? "Sign Up" : "Log In"}
					</button>

					{error && (
						<div className="alert alert-danger mt-3" role="alert">
							{signup ? "User already exist" : "User not found"}
						</div>
					)}
				</form>
			)}
		</div>
	);
}
