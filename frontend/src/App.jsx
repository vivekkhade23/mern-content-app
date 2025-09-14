import React from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Landing from "./components/Landing";
import Auth from "./components/Auth";
import Setup from "./components/Setup";
import Dashboard from "./components/Dashboard";
import Generate from "./components/Generate";
import Settings from "./components/Settings";

export default function App() {
	const navigate = useNavigate();
	const [user, setUser] = React.useState(null);

	function handleLogin(userObj) {
		setUser(userObj);
		navigate("/setup");
	}

	function handleLogout() {
		setUser(null);
		navigate("/");
	}

	return (
		<div className="container-fluid vh-100">
			<div className="row h-100">
				{/* <div className="mt-4">
            {user ? (
              <>
                <div className="small mb-2">Signed in as</div>
                <div className="fw-bold">{user.name}</div>
                <button className="btn btn-sm btn-outline-danger mt-2" onClick={handleLogout}>Log out</button>
              </>
            ) : (
              <div className="text-muted">Not signed in</div>
            )}
          </div> */}

				<div className="mt-4">
					{user ? (
						<div className="d-flex align-items-center p-3 border rounded shadow-sm">
							<div
								className="bg-primary text-white rounded-circle d-flex justify-content-center align-items-center me-3"
								style={{ width: 48, height: 48, fontSize: "1.2rem" }}
							>
								{user.name.charAt(0).toUpperCase()}
							</div>

							<div className="flex-grow-1">
								<div className="fw-bold">{user.name}</div>
							</div>

							<button
								className="btn btn-sm btn-outline-danger"
								onClick={handleLogout}
							>
								<i className="bi bi-box-arrow-right me-1"></i> Log out
							</button>
						</div>
					) : (
						<div className="text-muted text-center border rounded p-3">
							<i className="bi bi-person-circle fs-3 d-block mb-2"></i>
							Not signed in
						</div>
					)}
				</div>

				<main className="col-md-10 p-4 overflow-auto">
					<Routes>
						<Route
							path="/"
							element={<Landing user={user} onLogin={handleLogin} />}
						/>
						<Route path="/auth" element={<Auth onLogin={handleLogin} />} />
						<Route path="/setup" element={<Setup />} />
						<Route path="/dashboard" element={<Dashboard user={user} />} />
						<Route path="/generate" element={<Generate user={user} />} />
						<Route path="/settings" element={<Settings user={user} />} />
						<Route path="*" element={<Landing />} />
					</Routes>
				</main>
			</div>
		</div>
	);
}
