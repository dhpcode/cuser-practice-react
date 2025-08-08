import { useState } from "react";

//style
import "./App.css";

//components
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import UserLIst from "./components/userList/UserLIst";
import NewUserForm from "./components/newUser/NewUserForm";

function App() {
	const [users, setUsers] = useState([]);
	const [showModal, setShowModal] = useState(false);
	const handleModal = () => {
		setShowModal(true);
	};

	//closeModal
	const closeModal = (e) => {
		if (e.target.className === "overlay") {
			setShowModal(false);
		}
		if (e.key === "Escape") {
			setShowModal(false);
		}
	};

	//add user
	const addUser = (user) => {
		setUsers((prev) => {
			return [...prev, user];
		});
		setShowModal(false);
	};

	return (
		<div onClick={closeModal} onKeyDown={closeModal} className="App">
			<Navbar usersLength={users.length} />
			<main>
				<div className="no-users">
					{users.length === 0 && <h2>No Users</h2>}
				</div>
				<UserLIst users={users} setUsers={setUsers} />
			</main>
			{showModal && <NewUserForm addUser={addUser} />}
			<button onClick={handleModal} className="create-user">
				Create User
			</button>
			<Footer />
		</div>
	);
}

export default App;
