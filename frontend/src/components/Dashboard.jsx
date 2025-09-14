import React, { useEffect } from "react";
import api from "../api";
import { Link } from "react-router-dom";

export default function Dashboard({ user }) {
	const [contents, setContents] = React.useState([]);
	const [loading, setLoading] = React.useState(false);
	const [error, setError] = React.useState(null);
	const [history, setHistory] = React.useState([]);

	React.useEffect(() => {
		setLoading(true);
		api
			.fetchContents()
			.then((data) => setContents(data))
			.catch((err) => setError(err.message))
			.finally(() => setLoading(false));
	}, []);

	useEffect(() => {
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

	return (
		<div>
			<div className="d-flex justify-content-between mb-3">
				<h4>Dashboard</h4>

			</div>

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
					<div className="card p-3 card-wire mb-3">
					<Link to="/setup" className="btn btn-outline-primary btn-sm">
						Generate New Content
					</Link>
					</div>

					<div className="card p-3 card-wire">
						<h5>Content History</h5>
						{loading && <div className="text-muted">Loading...</div>}
						{error && <div className="text-danger">{error}</div>}
						{!loading && !error && contents.length === 0 && (
							<div className="text-muted">No history yet.</div>
						)}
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
						{/* <ul className="list-group">
  {Array.isArray(contents) && contents?.map(c => (
    <li key={c._id} className="list-group-item">
      <div className="d-flex justify-content-between">
        <div>
          <strong>{c.type}</strong> — {c?.title || c?.prompt}
          <div className="small text-muted">
            {c?.createdAt ? new Date(c.createdAt).toLocaleString() : ""}
          </div>
        </div>
      </div>
    </li>
  ))}
</ul> */}
					</div>
				</div>
			</div>
		</div>
	);
}
