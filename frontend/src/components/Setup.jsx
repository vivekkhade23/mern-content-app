import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Setup() {
	const nav = useNavigate();
	const [goal, setGoal] = React.useState("Blog Post");
	const [tone, setTone] = React.useState("Friendly");
	const [language, setLanguage] = React.useState("English");

	function continueHandler(e) {
		e.preventDefault();
		localStorage.setItem("setup", JSON.stringify({ goal, tone, language }));
		nav("/generate");
	}

	return (
		<div className="row">
			<div className="col-md-4">
				<div className="card p-3 card-wire">
					<h6>Quick actions</h6>
					<Link to="/setup">
						{" "}
						<button className="btn btn-secondary btn-sm w-100 mb-2">
							{" "}
							+ New Content
						</button>
					</Link>
					<Link to="/dashboard" className="text-dark text-decoration-none">
						<div className="mt-2 w-100 mb-2">Templates</div>
					</Link>

					<div>English</div>

					<Link to="/settings" className="text-dark text-decoration-none">
						<div className="mt-2 w-100 mb-2">Setting</div>
					</Link>
				</div>
			</div>

			<div className="col-md-8 card p-4 card-wire">
				<h2>Let's get you started!</h2>
				<form onSubmit={continueHandler}>
					<div className="mb-3">
						<label className="form-label">Choose content goal</label>
						<div className="d-flex flex-wrap gap-2">
							{[
								"Blog Post",
								"Instagram Caption",
								"Email Newsletter",
								"Product Description",
							].map((g) => (
								<button
									key={g}
									type="button"
									onClick={() => setGoal(g)}
									className={`btn ${
										goal === g ? "btn-primary" : "btn-outline-secondary"
									}`}
								>
									{g}
								</button>
							))}
						</div>
					</div>

					<div className="mb-3">
						<label className="form-label">Pick tone</label>
						<div>
							{["Friendly", "Professional", "Witty"].map((t) => (
								<div className="form-check form-check-inline" key={t}>
									<input
										className="form-check-input"
										type="radio"
										id={t}
										name="tone"
										checked={tone === t}
										onChange={() => setTone(t)}
									/>
									<label className="form-check-label" htmlFor={t}>
										{t}
									</label>
								</div>
							))}
						</div>
					</div>

					<div className="mb-3">
						<label className="form-label">Choose language</label>
						<div>
							{["English", "Hindi", "Marathi"].map((l) => (
								<div className="form-check form-check-inline" key={l}>
									<input
										className="form-check-input"
										type="radio"
										id={l}
										name="lang"
										checked={language === l}
										onChange={() => setLanguage(l)}
									/>
									<label className="form-check-label" htmlFor={l}>
										{l}
									</label>
								</div>
							))}
						</div>
					</div>

					<button className="btn btn-success" type="submit">
						Continue
					</button>
				</form>
			</div>
		</div>
	);
}
