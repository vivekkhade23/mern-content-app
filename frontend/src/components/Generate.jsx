import React from "react";
import api from "../api";
import { Link } from "react-router-dom";

export default function Generate({ user }) {
	const [form, setForm] = React.useState(() => {
		const stored = localStorage.getItem("setup");
		const parsed = stored ? JSON.parse(stored) : {};
		return {
			type: parsed.goal || "Blog",
			prompt: "",
			tone: parsed.tone || "Friendly",
			language: parsed.language || "English",
		};
	});

	const [history, setHistory] = React.useState([]);
	const [loading, setLoading] = React.useState(false);
	const [saving, setSaving] = React.useState(false);
	const [error, setError] = React.useState(null);

	React.useEffect(() => {
		loadHistory();
	}, []);

	async function loadHistory() {
		setLoading(true);
		try {
			const data = await api.fetchContents();
			setHistory(Array.isArray(data) ? data : data?.data || []);
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	}

	async function handleSubmit(e) {
		e.preventDefault();
		setSaving(true);
		try {
			const payload = {
				type: form.type,
				title: form.prompt.slice(0, 60),
				tone: form.tone,
				language: form.language,
				prompt: form.prompt,
				result: `Mock result for "${form.prompt}"`,
			};

			const created = await api.createContent(payload);
			setHistory((prev) => [created, ...prev]);
			setForm((f) => ({ ...f, prompt: "" }));
			loadHistory();
		} catch (err) {
			setError(err.message);
		} finally {
			setSaving(false);
		}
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

			<div className="col-md-8">
				<div className="card p-3 card-wire">
					<div className="d-flex justify-content-between align-items-center mb-3">
						<h4>Generate New Content</h4>
					</div>

					<form onSubmit={handleSubmit}>
						<div className="mb-2">
							<label className="form-label">Select Content Type</label>
							<select
								className="form-select"
								value={form.type}
								onChange={(e) => setForm({ ...form, type: e.target.value })}
							>
								<option>Blog</option>
								<option>Instagram Caption</option>
								<option>Email</option>
								<option>Product Description</option>
							</select>
						</div>

						<div className="mb-2">
							<label className="form-label">Input Prompt Details</label>
							<input
								className="form-control"
								value={form.prompt}
								onChange={(e) => setForm({ ...form, prompt: e.target.value })}
								placeholder="Topic or prompt"
								required
							/>
						</div>

						<div className="row mb-3">
							<div className="col">
								<label className="form-label">Tone</label>
								<select
									className="form-select"
									value={form.tone}
									onChange={(e) => setForm({ ...form, tone: e.target.value })}
								>
									<option>Friendly</option>
									<option>Professional</option>
									<option>Witty</option>
								</select>
							</div>
							<div className="col">
								<label className="form-label">Language</label>
								<select
									className="form-select"
									value={form.language}
									onChange={(e) =>
										setForm({ ...form, language: e.target.value })
									}
								>
									<option>English</option>
									<option>Hindi</option>
									<option>Marathi</option>
								</select>
							</div>
						</div>

						<div className="mb-3">
							<button
								className="btn btn-primary"
								type="submit"
								disabled={saving}
							>
								{saving ? "Generating..." : "Generate"}
							</button>
						</div>

						{error && <div className="text-danger mb-2">{error}</div>}
					</form>

					<hr />

					<h6>History</h6>
					{loading && <div className="text-muted">Loading history...</div>}
					<ul className="list-group">
						{history?.map((h) => (
							<li key={h?._id} className="list-group-item">
								<div>
									<strong>{h.type}</strong> — {h?.title || h?.prompt}
								</div>
								<div className="small text-muted">
									{new Date(h?.createdAt).toLocaleString()}
								</div>
								<div className="mt-2">{h.result}</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
