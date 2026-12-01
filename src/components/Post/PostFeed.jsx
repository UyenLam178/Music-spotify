import { useTranslation } from "react-i18next";
import { postErrorMessage } from "../../utils/post";
import Button from "../Common/Button";
import Loading from "../Common/Loading";
import StatusBanner from "../Common/StatusBanner";
import PostCard from "./PostCard";

// Hiển thị 1 danh sách bài (kết quả của usePostList): loading, lỗi, rỗng, "Tải thêm".
export default function PostFeed({ list, emptyText }) {
    const { t } = useTranslation();
    const { posts, loading, moreBusy, error, hasMore, reload, loadMore, replace, remove } = list;

    if (loading) return <Loading />;

    return (
        <div className="post-list">
            {error && (
                <div>
                    <StatusBanner
                        status={{ type: "error", message: postErrorMessage(error, t) }}
                    />
                    <Button variant="outline" size="sm" onClick={reload}>
                        {t("post.retry")}
                    </Button>
                </div>
            )}

            {!error && posts.length === 0 && <p className="sb-hint">{emptyText}</p>}

            {posts.map((post) => (
                <PostCard key={post.id} post={post} onChange={replace} onRemoved={remove} />
            ))}

            {hasMore && (
                <div className="post-more">
                    <Button variant="outline" onClick={loadMore} isLoading={moreBusy}>
                        {t("post.loadMore")}
                    </Button>
                </div>
            )}
        </div>
    );
}
