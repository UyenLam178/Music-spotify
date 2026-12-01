import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../context/AuthContext";
import * as postService from "../../services/postService";
import { Role } from "../../utils/enums";
import PostComposer from "./PostComposer";
import PostFeed from "./PostFeed";
import usePostList from "./usePostList";

// Tab "Bài đăng" trên trang nghệ sĩ (E6). Nghệ sĩ xem trang của chính mình thì có thêm form đăng bài.
export default function ArtistPostsTab({ artistId }) {
    const { t } = useTranslation();
    const { user } = useAuth();
    const fetchPage = useCallback((page) => postService.getArtistPosts(artistId, page), [artistId]);
    const list = usePostList(fetchPage);
    const isSelf = user?.role === Role.ARTIST && String(user.id) === String(artistId);

    return (
        <section className="section post-section">
            {isSelf && <PostComposer onCreated={list.prepend} />}
            <PostFeed list={list} emptyText={t("post.emptyArtist")} />
        </section>
    );
}
