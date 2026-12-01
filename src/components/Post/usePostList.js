import { useCallback, useEffect, useRef, useState } from "react";
import { mergePosts } from "../../utils/post";

// Danh sách bài đăng có "Tải thêm", dùng chung cho bảng tin, trang nghệ sĩ, bài của tôi.
// fetchPage(page) phải được bọc useCallback (đổi hàm = tải lại từ trang 0).
export default function usePostList(fetchPage) {
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [moreBusy, setMoreBusy] = useState(false);
    const [error, setError] = useState(null);
    // Chỉ nhận kết quả của lần gọi mới nhất (tránh response cũ ghi đè)
    const reqId = useRef(0);

    const load = useCallback(async () => {
        const id = ++reqId.current;
        try {
            const data = await fetchPage(0);
            if (id !== reqId.current) return;
            setPosts(data?.content || []);
            setPage(data?.page ?? 0);
            setTotalPages(data?.totalPages ?? 1);
            setError(null);
        } catch (err) {
            if (id === reqId.current) setError(err);
        } finally {
            if (id === reqId.current) setLoading(false);
        }
    }, [fetchPage]);

    useEffect(() => {
        let cancelled = false;
        Promise.resolve().then(() => !cancelled && load());
        return () => {
            cancelled = true;
            reqId.current += 1;
        };
    }, [load]);

    const loadMore = useCallback(async () => {
        setMoreBusy(true);
        const id = reqId.current;
        try {
            const data = await fetchPage(page + 1);
            if (id !== reqId.current) return;
            setPosts((old) => mergePosts(old, data?.content || []));
            setPage(data?.page ?? page + 1);
            setTotalPages(data?.totalPages ?? totalPages);
        } catch (err) {
            if (id === reqId.current) setError(err);
        } finally {
            setMoreBusy(false);
        }
    }, [fetchPage, page, totalPages]);

    // Bài mới đăng: chèn lên đầu
    const prepend = useCallback((post) => setPosts((old) => mergePosts([post], old)), []);
    // Bài đã sửa / đổi số tim: thay bằng bản mới
    const replace = useCallback((post) => setPosts((old) => old.map((p) => (p.id === post.id ? post : p))), []);
    // Bài đã xóa / bị gỡ
    const remove = useCallback((postId) => setPosts((old) => old.filter((p) => p.id !== postId)), []);

    return {
        posts,
        loading,
        moreBusy,
        error,
        hasMore: page + 1 < totalPages,
        reload: load,
        loadMore,
        prepend,
        replace,
        remove,
    };
}
