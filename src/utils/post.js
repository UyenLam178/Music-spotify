import { extractErrorMessage } from "../services/api";

// Giới hạn của backend (CreatePostRequest / FileStorageService) để kiểm tra trước khi gửi
export const POST_LIMITS = {
    contentMax: 2000,
    maxImages: 4,
    imageMaxBytes: 2 * 1024 * 1024,
    imageTypes: ["image/jpeg", "image/png", "image/webp"],
};

// Kiểm tra danh sách ảnh (mảng File). Trả về key i18n + tham số, hoặc null nếu hợp lệ.
export function checkImages(files) {
    if (files.length > POST_LIMITS.maxImages) return { key: "post.errMaxImages" };
    for (const file of files) {
        if (!POST_LIMITS.imageTypes.includes(file.type)) return { key: "post.errImageType", name: file.name };
        if (file.size > POST_LIMITS.imageMaxBytes) return { key: "post.errImageSize", name: file.name };
    }
    return null;
}

// Giờ server ("2026-11-30T09:00:00.418237") là giờ Việt Nam, không kèm múi giờ.
// Gắn +07:00 để máy ở múi giờ nào cũng tính đúng "bao lâu trước".
export function parseServerTime(value) {
    return new Date(String(value).slice(0, 19) + "+07:00");
}

// "Vừa xong", "5 phút trước"... quá 7 ngày thì hiện ngày tháng. t = hàm dịch của i18next
export function timeAgo(value, t) {
    if (!value) return "";
    const seconds = Math.max(0, (Date.now() - parseServerTime(value).getTime()) / 1000);
    if (seconds < 60) return t("post.justNow");
    if (seconds < 3600) return t("post.minutesAgo", { n: Math.floor(seconds / 60) });
    if (seconds < 86400) return t("post.hoursAgo", { n: Math.floor(seconds / 3600) });
    if (seconds < 7 * 86400) return t("post.daysAgo", { n: Math.floor(seconds / 86400) });
    const [y, m, d] = String(value).split("T")[0].split("-");
    return `${d}/${m}/${y}`;
}

// Bài chưa sửa thì updatedAt giống hệt createdAt (so nguyên chuỗi)
export const isEdited = (post) => !!post.updatedAt && post.updatedAt !== post.createdAt;

// Gộp trang mới vào danh sách đang hiện, bỏ bài trùng id (bài mới chen lên đầu lúc đang cuộn)
export function mergePosts(oldList, newList) {
    const seen = new Set(oldList.map((p) => p.id));
    return [...oldList, ...newList.filter((p) => !seen.has(p.id))];
}

// message tiếng Anh cố định của backend -> key i18n
const MESSAGE_KEYS = {
    "Content is required": "post.errContentRequired",
    "Content must not exceed 2000 characters": "post.errContentTooLong",
    "Maximum 4 images": "post.errMaxImages",
    "Post does not exist": "post.errNotFound",
    "Only active artists can manage posts": "post.errNotArtist",
    "Image must not exceed 2MB": "post.errImageSizeServer",
    "Only JPG, PNG or WEBP images are allowed": "post.errImageTypeServer",
    "Invalid or corrupted image file": "post.errImageCorrupt",
    "File is too large": "post.errImageSizeServer",
};

// Lỗi API -> câu hiển thị theo ngôn ngữ hiện tại (message lạ thì dùng extractErrorMessage)
export function postErrorMessage(err, t) {
    const raw = err?.response?.data?.message;
    const key = typeof raw === "string" ? MESSAGE_KEYS[raw] : null;
    return key ? t(key) : extractErrorMessage(err);
}

// "Post does not exist" -> bài đã bị xóa / nghệ sĩ bị khóa
export const isPostGone = (err) => err?.response?.data?.message === "Post does not exist";
