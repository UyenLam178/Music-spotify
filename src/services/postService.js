import api from "./api";

// Module Post (bài đăng của nghệ sĩ). Khớp backend: docs/post.md
// Mọi API đều cần đăng nhập (Bearer token do api.js tự gắn).
//
// PostResponse:
//   { id, content, imageUrls[], artistId, artistName, artistAvatarUrl,
//     likeCount, likedByMe, createdAt, updatedAt }
// Danh sách trả PageResponse: { content: PostResponse[], page, size, totalElements, totalPages }

export const PAGE_SIZE = 20;

// ===== Mọi người (USER / ARTIST / ADMIN) =====

// Bảng tin: bài của mọi nghệ sĩ, mới nhất trước
export const getFeed = async (page = 0, size = PAGE_SIZE) =>
    (await api.get("/posts", { params: { page, size } })).data;

// Bài của 1 nghệ sĩ (nghệ sĩ không tồn tại / bị khóa => trang rỗng, không lỗi)
export const getArtistPosts = async (artistId, page = 0, size = PAGE_SIZE) =>
    (await api.get(`/posts/artists/${artistId}`, { params: { page, size } })).data;

// Thích / bỏ thích: server chỉ trả { message }, KHÔNG trả số lượt thích mới
// => frontend tự cộng / trừ (xem PostCard).
export const likePost = async (postId) => (await api.post(`/posts/${postId}/like`)).data;
export const unlikePost = async (postId) => (await api.delete(`/posts/${postId}/like`)).data;

// ===== Nghệ sĩ (ARTIST) =====

// Đăng bài: multipart/form-data, key "content" + lặp key "images" (tối đa 4 ảnh)
export const createPost = async (content, images = []) => {
    const form = new FormData();
    form.append("content", content);
    images.forEach((file) => form.append("images", file));
    return (
        await api.post("/artist/posts", form, {
            // để axios tự đặt boundary cho multipart
            headers: { "Content-Type": undefined },
            // 4 ảnh x 2MB trên mạng chậm có thể lâu hơn mặc định
            timeout: 60000,
        })
    ).data;
};

// Bài của tôi
export const getMyPosts = async (page = 0, size = PAGE_SIZE) =>
    (await api.get("/artist/posts", { params: { page, size } })).data;

// Sửa nội dung chữ (ảnh KHÔNG sửa được). Trả về PostResponse mới
export const updatePost = async (postId, content) =>
    (await api.put(`/artist/posts/${postId}`, { content })).data;

// Xóa bài của mình
export const deletePost = async (postId) => (await api.delete(`/artist/posts/${postId}`)).data;

// ===== Quản trị viên (ADMIN) =====

// Gỡ bài vi phạm (xóa hẳn)
export const removePostAsAdmin = async (postId) => (await api.delete(`/admin/posts/${postId}`)).data;
