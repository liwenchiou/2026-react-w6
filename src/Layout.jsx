import { Outlet } from 'react-router';
import Header from "./components/Header";
import Footer from "./components/Footer";
function Layout() {
    return <>
        <Header />
        <main className="pt-24 bg-orange-50/30 min-h-screen">
            <Outlet />
        </main>
        <Footer />
    </>
}
export default Layout