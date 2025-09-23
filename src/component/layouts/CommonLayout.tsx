import React from 'react'
import Header from './../common/Header';
import { Outlet } from 'react-router-dom';
import Footer from './../common/Footer';

const CommonLayout = () => {
    return (
        <div className="max-w-7xl mx-auto ">
            <Header />
                <main className="py-6">
                    <Outlet />
                </main>
            <Footer />
        </div>
    )
}

export default CommonLayout
