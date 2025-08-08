//style
import "./UserList.css";

import React from "react";

function UserLIst({ users, setUsers }) {
	const handleDelete = (id) => {
		// const filteredUsers = users.filter((user) => user.id !== id);
		// setUsers(filteredUsers);
		setUsers((prev) => prev.filter((user) => user.id !== id));
	};

	return (
		<div className="userList">
			<div className="userList-container container">
				{users.map((user) => {
					return (
						<div className="card" key={user.id}>
							<div className="card-inner">
								<img
									src={user.imageUrl}
									alt={user.firstName}
									height={150}
									width={150}
								/>
								<h3>
									{user.firstName} {user.lastName}, {user.age} age
								</h3>
								<p>From: {user.from}</p>
								<p>Job: {user.job}</p>
								<p>Gender: {user.gender}</p>
								<button onClick={() => handleDelete(user.id)}>Delete</button>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}

export default UserLIst;
