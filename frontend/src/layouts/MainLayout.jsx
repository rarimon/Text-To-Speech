import React from 'react';
import AppNavbar from "./AppNavbar.jsx";
import AppFooter from "./AppFooter.jsx";

const MainLayout = (props) => {
    return (


            <div className="d-flex flex-column min-vh-100">
                {/* Header */}
                <AppNavbar />


                {/* Main */}
                <main className="flex-grow-1 container my-4">

                        {props.children}

                </main>



                {/* Footer */}
                <AppFooter />
            </div>



    );
};

export default MainLayout;