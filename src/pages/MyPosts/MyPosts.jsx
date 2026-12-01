import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import * as postService from "../../services/postService";
import PostComposer from "../../components/Post/PostComposer";
import PostFeed from "../../components/Post/PostFeed";
import usePostList from "../../components/Post/usePostList";

// Bài đăng của tôi (chỉ ARTIST, xem App.jsx): đăng mới, sửa chữ, xóa (E1 → E4).
export default function MyPosts() {
    const { t } = useTranslation();
    const fetchPage = useCallback((page) => postService.getMyPosts(page), []);
    const list = usePostList(fetchPage);

    return (
        <div className="post-page">
            <div className="section-head">
                <h1 className="post-page-title">{t("post.myPostsTitle")}</h1>
            </div>
            <PostComposer onCreated={list.prepend} />
            <PostFeed list={list} emptyText={t("post.emptyMine")} />
        </div>
    );
}
