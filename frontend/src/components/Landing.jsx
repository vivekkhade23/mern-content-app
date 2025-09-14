import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Landing({ user, onLogin }) {
	const nav = useNavigate();
	return (
		<div className="card p-5 card-wire justify-self-center">
			<div className="d-flex align-items-center justify-content-between">
				<div className="d-flex align-items-center gap-2">
					<div
						className="bg-secondary"
						style={{ width: 20, height: 20, borderRadius: 6 }}
					/>
					<h5 className="mb-0">HO</h5>
				</div>

				<div className="d-flex align-items-center gap-3">
					{user ? (
						<Link className="nav-link" to="/dashboard">
							{" "}
							<h5>Home</h5>
						</Link>
					) : (
						<Link className="nav-link" to="/auth" onLogin={onLogin}>
							{" "}
							<h5>Home</h5>
						</Link>
					)}

					{user ? (
						<Link className="nav-link" to="/dashboard">
							{" "}
							<h5>About</h5>
						</Link>
					) : (
						<Link className="nav-link" to="/auth" onLogin={onLogin}>
							{" "}
							<h5>About</h5>
						</Link>
					)}

					{user ? (
						<Link className="nav-link" to="/dashboard">
							{" "}
							<h5>Help</h5>
						</Link>
					) : (
						<Link className="nav-link" to="/auth" onLogin={onLogin}>
							{" "}
							<h5>Help</h5>
						</Link>
					)}
				</div>
			</div>

			<div className="row d-flex justify-content-center">
				<div className="col-md-7">
					<h1 className="display-5">
						Create content 10x faster with AI — in English or Hindi
					</h1>
					<ul>
						<li>Write blogs, social posts, emails in seconds.</li>
						<li>Supports multiple languages</li>
					</ul>
					<div className="row">
						<div className="col d-flex justify-content-center">
							{user ? (
								<button
									className="btn btn-dark btn-md"
									onClick={() => nav("/setup")}
								>
									Try for Free
								</button>
							) : (
								<button className="btn btn-dark btn-md">
									<Link className="nav-link" to="/auth" onLogin={onLogin}>
										Try for Free
									</Link>
								</button>
							)}
						</div>
					</div>
				</div>
			</div>
			<div className="row d-flex justify-content-center mt-4">
				<div className="col-md-5 d-flex align-items-center justify-content-center">
					<div className="text-center text-muted">
						<div className="d-flex gap-2 justify-content-center">
							<div
								className="bg-secondary"
								style={{ width: 180, height: 50, borderRadius: 6 }}
							/>
							<div
								className="bg-secondary"
								style={{ width: 180, height: 50, borderRadius: 6 }}
							/>
							<div
								className="bg-secondary"
								style={{ width: 180, height: 50, borderRadius: 6 }}
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
