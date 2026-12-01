import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PlayerProvider } from "./context/PlayerContext";
import { LikeProvider } from "./context/LikeContext";
import MainLayout from "./components/Layout/MainLayout";
import ProtectedRoute from "./components/Common/ProtectedRoute";
import AuthLayout from "./components/Layout/AuthLayout";

import Home from "./pages/Home/Home";
import Search from "./pages/Search/Search";
import Library from "./pages/Library/Library";
import Genre from "./pages/Genre/Genre";
import Genres from "./pages/Genres/Genres";
import Liked from "./pages/Liked/Liked";
import Playlist from "./pages/Playlist/Playlist";
import Artist from "./pages/Artist/Artist";
import Song from "./pages/Song/Song";
import History from "./pages/History/History";
import Profile from "./pages/Profile/Profile";
import Admin from "./pages/Admin/Admin";
import ArtistStudio from "./pages/ArtistStudio/ArtistStudio";
import Feed from "./pages/Feed/Feed";
import MyPosts from "./pages/MyPosts/MyPosts";
import { Role } from "./utils/enums";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import VerifyOtp from "./pages/VerifyOtp/VerifyOtp";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import ResetPassword from "./pages/ResetPassword/ResetPassword";
import NotFound from "./pages/NotFound/NotFound";

import "./index.css";
import "./App.css";

function LegacyGenreRedirect() {
  const { genreId } = useParams();
  return <Navigate to={`/genres/${genreId}`} replace />;
}

function App() {
  return (
      <BrowserRouter>
        <AuthProvider>
          <LikeProvider>
          <PlayerProvider>
            <Routes>
              {/* Trang xác thực - không dùng MainLayout (không có sidebar/player) */}
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/verify-otp" element={<VerifyOtp />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
              </Route>

              {/* Các trang chính - dùng chung MainLayout kiểu Spotify */}
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<Search />} />
                <Route path="/library" element={<Library />} />
                <Route path="/genres" element={<Genres />} />
                <Route path="/genres/:genreId" element={<Genre />} />
                {/* đường dẫn cũ */}
                <Route path="/genre/:genreId" element={<LegacyGenreRedirect />} />
                <Route path="/liked" element={<Liked />} />
                <Route path="/playlist/:id" element={<Playlist />} />
                <Route path="/artist/:id" element={<Artist />} />
                <Route path="/song/:id" element={<Song />} />
                <Route path="/history" element={<History />} />
                <Route path="/feed" element={<Feed />} />
                <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin"
                    element={
                      <ProtectedRoute roles={[Role.ADMIN]}>
                        <Admin />
                      </ProtectedRoute>
                    }
                />
                <Route
                    path="/artist-studio"
                    element={
                      <ProtectedRoute roles={[Role.ARTIST]}>
                        <ArtistStudio />
                      </ProtectedRoute>
                    }
                />
                <Route
                    path="/my-posts"
                    element={
                      <ProtectedRoute roles={[Role.ARTIST]}>
                        <MyPosts />
                      </ProtectedRoute>
                    }
                />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </PlayerProvider>
          </LikeProvider>
        </AuthProvider>
      </BrowserRouter>
  );
}

export default App;
