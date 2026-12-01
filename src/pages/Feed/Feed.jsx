import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../context/AuthContext";
import * as postService from "../../services/postService";
import { Role } from "../../utils/enums";
import LoginPrompt from "../../components/Common/LoginPrompt";
import PostComposer from "../../components/Post/PostComposer";
import PostFeed from "../../components/Post/PostFeed";
import usePostList from "../../components/Post/usePostList";

// Bảng tin: bài đăng của mọi nghệ sĩ, mới nhất trước (E5). Backend bắt buộc đăng nhập.
function FeedInner() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const fetchPage = useCallback((page) => postService.getFeed(page), []);
    const list = usePostList(fetchPage);

    return (
        <div className="post-page">
            <div className="section-head">
                <h1 className="post-page-title">{t("post.feedTitle")}</h1>
            </div>
            {user?.role === Role.ARTIST && <PostComposer onCreated={list.prepend} />}
            <PostFeed list={list} emptyText={t("post.emptyFeed")} />
        </div>
    );
}

export default function Feed() {
    const { isAuthenticated } = useAuth();
    if (!isAuthenticated) return <LoginPrompt />;
    return <FeedInner />;
}
