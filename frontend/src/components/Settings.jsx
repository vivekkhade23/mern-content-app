import React from "react";
import { Link } from "react-router-dom";

export default function Settings({ user }) {
	const [pro, setPro] = React.useState(false);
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
				<div className="card p-4 card-wire">
					<h3>Settings & Subscription</h3>
					<div className="mb-3">
						<button
							className="btn btn-outline-secondary"
							onClick={() => setPro(true)}
						>
							Upgrade to Pro
						</button>
					</div>

					<div className="mb-3">
						<h6>Usage</h6>
						<div>
							Number of words left: <strong>1200</strong>
						</div>
					</div>

					<div className="mb-3">
						<h6>Payment</h6>
						<div className="text-muted">No payment method on file</div>
					</div>
				</div>
			</div>
		</div>
	);
}
