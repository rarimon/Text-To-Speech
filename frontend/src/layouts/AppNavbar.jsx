import {Fragment} from "react";


const AppNavbar = () => {
    return (
        <header className="bg-primary text-white py-3 shadow-sm">
            <div className="container d-flex justify-content-between align-items-center">
                {/* Logo / Brand */}
                <h1 className="h4 m-0">TTS</h1>

                {/* Navigation / User Info */}
                <div className="d-flex align-items-center gap-3">
                    <span>Welcome, User</span>
                </div>
            </div>
        </header>
    );
};

export default AppNavbar;