import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../context/AuthContext";
import * as postService from "../../services/postService";
import { resolveAssetUrl } from "../../services/api";
import { Role } from "../../utils/enums";
import { placeholderCover } from "../../utils/cover";
import { isEdited, isPostGone, parseServerTime, POST_LIMITS, postErrorMessage, timeAgo } from "../../utils/post";
import { IconEdit, IconHeart, IconTrash } from "../Common/Icons";
import Button from "../Common/Button";
import Modal from "../Common/Modal";
import StatusBanner from "../Common/StatusBanner";

// Thẻ 1 bài đăng: ảnh đại diện + nghệ danh, nội dung, lưới 1–4 ảnh, nút tim.
//   - Chủ bài (ARTIST): sửa nội dung, xóa bài (E3, E4)
//   - ADMIN: gỡ bài vi phạm (E9)
// onChange(post): thay bài trong danh sách; onRemoved(postId): bỏ bài khỏi danh sách.
export default function PostCard({ post, onChange, onRemoved }) {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [liking, setLiking] = useState(false);
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState("");
    const [busy, setBusy] = useState(false);
    const [confirm, setConfirm] = useState(false);
    const [lightbox, setLightbox] = useState(null);
    const [status, setStatus] = useState({ type: "", message: "" });

    const isMine = user?.role === Role.ARTIST && user?.id === post.artistId;
    const isAdmin = user?.role === Role.ADMIN;
    const images = post.imageUrls || [];
    const avatar = post.artistAvatarUrl ? resolveAssetUrl(post.artistAvatarUrl) : placeholderCover(post.artistName);

    // Nút tim đổi ngay khi bấm (server không trả số tim mới); lỗi thì trả lại như cũ.
    // `liking` khóa nút khi request trước chưa xong, tránh số lệch.
    const toggleLike = async () => {
        if (liking) return;
        const wasLiked = post.likedByMe;
        setLiking(true);
        setStatus({ type: "", message: "" });
        onChange?.({
            ...post,
            likedByMe: !wasLiked,
            likeCount: Math.max(0, post.likeCount + (wasLiked ? -1 : 1)),
        });
        try {
            if (wasLiked) await postService.unlikePost(post.id);
            else await postService.likePost(post.id);
        } catch (err) {
            if (isPostGone(err)) {
                onRemoved?.(post.id); // bài vừa bị xóa / nghệ sĩ vừa bị khóa
            } else {
                onChange?.(post);
                setStatus({ type: "error", message: postErrorMessage(err, t) });
            }
        } finally {
            setLiking(false);
        }
    };

    const startEdit = () => {
        setDraft(post.content);
        setStatus({ type: "", message: "" });
        setEditing(true);
    };

    const saveEdit = async () => {
        const content = draft.trim();
        if (!content) {
            setStatus({ type: "error", message: t("post.errContentRequired") });
            return;
        }
        if (content === post.content) {
            setEditing(false);
            return;
        }
        setBusy(true);
        try {
            // Dùng đúng response của server (giữ ảnh, likedByMe, updatedAt mới)
            onChange?.(await postService.updatePost(post.id, content));
            setEditing(false);
            setStatus({ type: "", message: "" });
        } catch (err) {
            if (isPostGone(err)) onRemoved?.(post.id);
            else setStatus({ type: "error", message: postErrorMessage(err, t) });
        } finally {
            setBusy(false);
        }
    };

    // Xóa bài: chủ bài gọi E4, Admin gọi E9
    const doDelete = async () => {
        setBusy(true);
        try {
            if (isMine) await postService.deletePost(post.id);
            else await postService.removePostAsAdmin(post.id);
            onRemoved?.(post.id);
        } catch (err) {
            if (isPostGone(err)) {
                onRemoved?.(post.id); // đã bị xóa từ trước: cứ bỏ khỏi danh sách
            } else {
                setConfirm(false);
                setStatus({ type: "error", message: postErrorMessage(err, t) });
            }
        } finally {
            setBusy(false);
        }
    };

    return (
        <article className="post-card">
            <header className="post-head">
                <Link to={`/artist/${post.artistId}`} className="post-avatar">
                    <img src={avatar} alt="" />
                </Link>
                <div className="post-meta">
                    <Link to={`/artist/${post.artistId}`} className="post-author">
                        {post.artistName}
                    </Link>
                    <span className="post-time" title={parseServerTime(post.createdAt).toLocaleString()}>
                        {timeAgo(post.createdAt, t)}
                        {isEdited(post) && ` · ${t("post.edited")}`}
                    </span>
                </div>
                {!editing && (isMine || isAdmin) && (
                    <div className="post-actions">
                        {isMine && (
                            <button
                                type="button"
                                className="btn-icon"
                                title={t("common.edit")}
                                aria-label={t("common.edit")}
                                onClick={startEdit}
                            >
                                <IconEdit />
                            </button>
                        )}
                        <button
                            type="button"
                            className="btn-icon"
                            title={isMine ? t("post.delete") : t("post.remove")}
                            aria-label={isMine ? t("post.delete") : t("post.remove")}
                            onClick={() => setConfirm(true)}
                        >
                            <IconTrash />
                        </button>
                    </div>
                )}
            </header>

            {editing ? (
                <div className="post-edit">
                    <textarea
                        value={draft}
                        maxLength={POST_LIMITS.contentMax}
                        rows={4}
                        onChange={(e) => setDraft(e.target.value)}
                        autoFocus
                    />
                    <div className="post-edit-bar">
                        <span className="sb-hint">
                            {draft.length}/{POST_LIMITS.contentMax}
                        </span>
                        <div className="post-edit-btns">
                            <Button variant="outline" size="sm" onClick={() => setEditing(false)} disabled={busy}>
                                {t("common.cancel")}
                            </Button>
                            <Button size="sm" onClick={saveEdit} isLoading={busy} disabled={!draft.trim()}>
                                {t("common.save")}
                            </Button>
                        </div>
                    </div>
                </div>
            ) : (
                <p className="post-content">{post.content}</p>
            )}

            {images.length > 0 && (
                <div className={`post-images count-${images.length}`}>
                    {images.map((url, i) => (
                        <button type="button" key={url} className="post-image" onClick={() => setLightbox(url)}>
                            <img src={resolveAssetUrl(url)} alt={t("post.imageAlt", { n: i + 1 })} loading="lazy" />
                        </button>
                    ))}
                </div>
            )}

            <footer className="post-foot">
                <button
                    type="button"
                    className={`post-like${post.likedByMe ? " liked" : ""}`}
                    aria-pressed={post.likedByMe}
                    aria-label={post.likedByMe ? t("common.unlike") : t("common.like")}
                    disabled={liking}
                    onClick={toggleLike}
                >
                    <IconHeart filled={post.likedByMe} />
                    <span>{post.likeCount}</span>
                </button>
            </footer>

            <StatusBanner status={status} />

            <Modal
                isOpen={confirm}
                onClose={() => !busy && setConfirm(false)}
                title={isMine ? t("post.deleteTitle") : t("post.removeTitle")}
                width={420}
            >
                <p className="sb-hint" style={{ marginBottom: 20 }}>
                    {isMine ? t("post.deleteConfirm") : t("post.removeConfirm")}
                </p>
                <div className="post-edit-btns" style={{ justifyContent: "flex-end" }}>
                    <Button variant="outline" onClick={() => setConfirm(false)} disabled={busy}>
                        {t("common.cancel")}
                    </Button>
                    <Button onClick={doDelete} isLoading={busy}>
                        {isMine ? t("post.delete") : t("post.remove")}
                    </Button>
                </div>
            </Modal>

            <Modal isOpen={!!lightbox} onClose={() => setLightbox(null)} width={900}>
                {lightbox && <img className="post-lightbox" src={resolveAssetUrl(lightbox)} alt="" />}
            </Modal>
        </article>
    );
}
