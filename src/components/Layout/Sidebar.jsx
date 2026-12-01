import logo from "../../assets/images/Logo.png";
import { useEffect, useState } from "react";
import {
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useTranslation } from "react-i18next";

import {
  IconHome,
  IconSearch,
  IconLibrary,
  IconPlus,
  IconHeart,
  IconHistory,
  IconFeed,
} from "../Common/Icons";

import LanguageSwitcher from "../Common/LanguageSwitcher";

import { useAuth } from "../../context/AuthContext";
import { Role } from "../../utils/enums";

import * as playlistService
  from "../../services/playlistService";
import CreatePlaylistModal from "../Playlist/CreatePlaylistModal";

export default function Sidebar({ open = false, onClose }) {
  const { t } = useTranslation();

  const {
    isAuthenticated,
    user,
  } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const onGenres = location.pathname === "/genres" || location.pathname.startsWith("/genres/");
  const onSearch = location.pathname === "/search";

  const [playlists, setPlaylists] =
      useState([]);

  const [createOpen, setCreateOpen] =
      useState(false);

  useEffect(() => {
    let cancelled = false;

    if (!isAuthenticated) {
      setPlaylists([]);
      return undefined;
    }

    const load = () =>
      playlistService
        .getMyPlaylists()
        .then((data) => {
          if (cancelled) return;
          setPlaylists(Array.isArray(data) ? data : data?.content || []);
        })
        .catch((error) => {
          console.error("Không lấy được playlist:", error);
          if (!cancelled) setPlaylists([]);
        });

    load();
    // Tải lại khi playlist được tạo / sửa / xóa / thêm bài ở nơi khác
    window.addEventListener(playlistService.PLAYLISTS_CHANGED, load);

    return () => {
      cancelled = true;
      window.removeEventListener(playlistService.PLAYLISTS_CHANGED, load);
    };
  }, [isAuthenticated]);

  const navItemClass = ({
                          isActive,
                        }) =>
      `sb-nav-item${
          isActive
              ? " active"
              : ""
      }`;

  // Backend bắt buộc playlist có tên + ít nhất 1 bài => mở form tạo thay vì tạo playlist rỗng
  const handleCreatePlaylist = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    setCreateOpen(true);
  };

  const handleCreated = (playlist) => {
    if (!playlist) return;
    if (playlist.id) navigate(`/playlist/${playlist.id}`);
  };

  return (
      <>
      <aside
          className={`sidebar${open ? " open" : ""}`}
          onClick={(e) => {
            // Bấm vào 1 liên kết trong ngăn kéo (điện thoại) -> đóng lại
            if (e.target.closest("a")) onClose?.();
          }}
      >
        <div className="sb-brand">
          <img src={logo} alt="MySpotify" className="sb-logo-dot" />

          <span>
                    MySpotify
                </span>
        </div>

        <nav className="sb-nav">
          <NavLink
              to="/"
              end
              className={
                navItemClass
              }
          >
            <IconHome />
            <span>
                        {t(
                            "common.home"
                        )}
                    </span>
          </NavLink>

          <NavLink
              to="/search"
              className={() => `sb-nav-item${onSearch ? " active" : ""}`}
          >
            <IconSearch />
            <span>
                        {t(
                            "common.search"
                        )}
                    </span>
          </NavLink>

          <NavLink
              to="/genres"
              className={() => `sb-nav-item${onGenres ? " active" : ""}`}
          >
            <IconSearch />
            <span>
                        {t(
                            "common.genres"
                        )}
                    </span>
          </NavLink>

          <NavLink to="/liked" className={navItemClass}>
            <IconHeart />
            <span>{t("common.likedSongs")}</span>
          </NavLink>

          <NavLink to="/history" className={navItemClass}>
            <IconHistory />
            <span>{t("history.title")}</span>
          </NavLink>

          <NavLink to="/feed" className={navItemClass}>
            <IconFeed />
            <span>{t("post.feedNav")}</span>
          </NavLink>
        </nav>

        {user?.role === Role.ARTIST && (
            <nav className="sb-nav">
              <div className="sb-section-label">{t("sidebar.artistArea")}</div>
              <NavLink to="/artist-studio" className={navItemClass}>
                <IconLibrary />
                <span>{t("studio.title")}</span>
              </NavLink>
              <NavLink to="/my-posts" className={navItemClass}>
                <IconFeed />
                <span>{t("post.myPostsNav")}</span>
              </NavLink>
            </nav>
        )}

        {user?.role === Role.ADMIN && (
            <nav className="sb-nav">
              <div className="sb-section-label">{t("sidebar.adminArea")}</div>
              <NavLink to="/admin" className={navItemClass}>
                <IconLibrary />
                <span>{t("admin.title")}</span>
              </NavLink>
            </nav>
        )}

        <div className="sb-library">
          <div className="sb-library-head">
            <NavLink
                to="/library"
                className="sb-library-title"
            >
              <IconLibrary />

              <span>
                            {t(
                                "common.library"
                            )}
                        </span>
            </NavLink>

            <button
                type="button"
                className="btn-icon"
                title={
                  isAuthenticated
                      ? t(
                          "common.createPlaylist"
                      )
                      : t(
                          "auth.loginRequired"
                      )
                }
                onClick={
                  handleCreatePlaylist
                }
            >
              <IconPlus />
            </button>
          </div>

          <div className="sb-playlist-list">
            {!isAuthenticated && (
                <p className="sb-hint">
                  {t(
                      "auth.loginRequired"
                  )}
                </p>
            )}

            {isAuthenticated &&
                playlists.length ===
                0 && (
                    <p className="sb-hint">
                      {t(
                          "playlist.empty"
                      )}
                    </p>
                )}

            {playlists.map(
                (playlist) => (
                    <NavLink
                        key={
                          playlist.id
                        }
                        to={`/playlist/${playlist.id}`}
                        className="sb-playlist-item"
                    >
                      <div className="sb-playlist-cover">
                        {playlist.coverImageUrl ? (
                            <img
                                src={
                                  playlist.coverImageUrl
                                }
                                alt=""
                            />
                        ) : (
                            <span>
                                            ♪
                                        </span>
                        )}
                      </div>

                      <div className="sb-playlist-meta">
                                    <span className="sb-playlist-name">
                                        {
                                          playlist.name
                                        }
                                    </span>

                        <span className="sb-playlist-sub">
                                        {t(
                                            "common.playlists"
                                        )}

                          {!playlist.isPublic &&
                              ` · ${t(
                                  "playlist.private"
                              )}`}
                                    </span>
                      </div>
                    </NavLink>
                )
            )}
          </div>
        </div>

        <LanguageSwitcher />
      </aside>
      <CreatePlaylistModal
          isOpen={createOpen}
          onClose={() => setCreateOpen(false)}
          onCreated={handleCreated}
      />
      </>
  );
}