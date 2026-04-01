import './App.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'mdb-ui-kit/css/mdb.min.css';


import { useAuth } from './hooks/auth-hook';
import { AuthContext } from './context/auth-context';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Header from './Component/Header';
import Footer from './Component/Footer';
import Home from './screens/Home';
import Donate from './screens/Donate';
import ReqForFood from './screens/ReqForFood';
import Contributors from './screens/Contributors';
import Contact from './screens/Contact';
import ViewProfile from './screens/ViewProfile';
import Signup from './screens/Signup';
import Login from './screens/Login';
import ResetPassword from './screens/ResetPassword';
import NewPassword from './screens/NewPassword';
import EditProfile from './screens/EditProfile';
import MapNew from './Component/MapNew';
import ReqViewFood from './screens/ReqViewFood';
import UserRecFood from './screens/UserRecFood';
import DetailUserRecFood from './screens/DetailUserRecFood';
import UserDonFood from './screens/UserDonFood';
import DetailUserDonFood from './screens/DetailUserDonFood';
import Timer from './screens/Timer';

function App() {
    const { token, login, logout, userId } = useAuth();

    return (
        <AuthContext.Provider
            value={{
                isLoggedIn: !!token,
                token: token,
                userId: userId,
                login: login,
                logout: logout
            }}
        >
            <Router>
                <Header />
                <Routes>
                    {/* Routes for logged-in users */}
                    {userId && (
                        <>
                            <Route path="/" element={<Home />} />
                            <Route path="/home" element={<Home />} />
                            <Route path="/donate" element={<Donate />} />
                            <Route path="/reqforfood" element={<ReqForFood />} />
                            <Route path="/food/:foodId/:userId" element={<ReqViewFood />} />
                            <Route path="/userrecfood" element={<UserRecFood />} />
                            <Route path="/userdonfood" element={<UserDonFood />} />
                            <Route path="/detailuserrecfood/:foodId/:userId" element={<DetailUserRecFood />} />
                            <Route path="/detailuserdonfood/:foodId/:userId" element={<DetailUserDonFood />} />
                            <Route path="/contributors" element={<Contributors />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/viewprofile" element={<ViewProfile />} />
                            <Route path="/editprofile" element={<EditProfile />} />
                            <Route path="/map" element={<MapNew />} />
                            <Route path="/timer" element={<Timer />} />
                        </>
                    )}

                    {/* Routes for not logged-in users */}
                    {!userId && (
                        <>
                            <Route path="/" element={<Home />} />
                            <Route path="/home" element={<Home />} />
                            <Route path="/contributors" element={<Contributors />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/signup" element={<Signup />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/reset-password" element={<ResetPassword />} />
                            <Route path="/reset-password/:token" element={<NewPassword />} />
                        </>
                    )}

                    {/* Redirect unknown routes to Home */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
                <Footer />
            </Router>
        </AuthContext.Provider>
    );
}

export default App;
