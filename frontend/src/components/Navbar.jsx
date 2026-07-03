import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {

    const { user, logout } = useContext(AuthContext);

    return (

<nav className="navbar navbar-expand-lg navbar-dark bg-dark">

<div className="container">

<span className="navbar-brand">

SpendWise

</span>

<div className="ms-auto d-flex align-items-center">

<span className="text-white me-3">

Welcome {user?.name}

</span>

<button
className="btn btn-danger"
onClick={logout}
>

Logout

</button>

</div>

</div>

</nav>

    );

}