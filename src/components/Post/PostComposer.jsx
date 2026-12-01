import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import * as postService from "../../services/postService";
import { checkImages, POST_LIMITS, postErrorMessage } from "../../utils/post";
import { IconImage, IconX } from "../Common/Icons";
import Button from "../Common/Button";
import StatusBanner from "../Common/StatusBanner";

// Form đăng bài (chỉ ARTIST): nội dung 1–2000 ký tự + tối đa 4 ảnh JPG/PNG/WEBP (≤ 2MB/ảnh).
// Ảnh KHÔNG sửa được sau khi đăng (backend chỉ cho sửa chữ).
export default function PostComposer({ onCreated }) {
    const { t } = useTranslation();
    const [content, setContent] = useState("");
    const [files, setFiles] = useState([]);
    const [imageError, setImageError] = useState("");
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState({ type: "", message: "" });
    const inputRef = useRef(null);

    const previews = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files]);
    useEffect(() => () => previews.forEach((u) => URL.revokeObjectURL(u)), [previews]);

    const imageMsg = (err) => t(err.key, { name: err.name });

    const handleFiles = (e) => {
        const next = [...files, ...Array.from(e.target.files || [])];
        e.target.value = ""; // cho phép chọn lại đúng file vừa bỏ
        const err = checkImages(next);
        if (err) {
            setImageError(imageMsg(err));
            return;
        }
        setImageError("");
        setFiles(next);
    };

    const removeFile = (index) => {
        setFiles((old) => old.filter((_, i) => i !== index));
        setImageError("");
    };

    const submit = async (e) => {
        e.preventDefault();
        const text = content.trim();
        if (!text) {
            setStatus({ type: "error", message: t("post.errContentRequired") });
            return;
        }
        setBusy(true);
        setStatus({ type: "", message: "" });
        try {
            const post = await postService.createPost(text, files);
            setContent("");
            setFiles([]);
            setImageError("");
            onCreated?.(post);
            setStatus({ type: "success", message: t("post.posted") });
        } catch (err) {
            // Giữ nguyên nội dung / ảnh đã chọn để người dùng sửa rồi gửi lại
            setStatus({ type: "error", message: postErrorMessage(err, t) });
        } finally {
            setBusy(false);
        }
    };

    return (
        <form className="post-composer" onSubmit={submit}>
            <textarea
                value={content}
                maxLength={POST_LIMITS.contentMax}
                rows={3}
                placeholder={t("post.placeholder")}
                aria-label={t("post.placeholder")}
                onChange={(e) => setContent(e.target.value)}
                disabled={busy}
            />

            {previews.length > 0 && (
                <div className="post-previews">
                    {previews.map((src, i) => (
                        <div className="post-preview" key={src}>
                            <img src={src} alt="" />
                            <button
                                type="button"
                                className="post-preview-x"
                                aria-label={t("post.removeImage")}
                                onClick={() => removeFile(i)}
                                disabled={busy}
                            >
                                <IconX />
                            </button>
                        </div>
                    ))}
                </div>
            )}
            {imageError && <span className="field-error">{imageError}</span>}

            <div className="post-composer-bar">
                <div className="post-composer-left">
                    <input
                        ref={inputRef}
                        type="file"
                        accept={POST_LIMITS.imageTypes.join(",")}
                        multiple
                        hidden
                        onChange={handleFiles}
                    />
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => inputRef.current?.click()}
                        disabled={busy || files.length >= POST_LIMITS.maxImages}
                    >
                        <IconImage /> {t("post.addImages", { n: files.length, max: POST_LIMITS.maxImages })}
                    </Button>
                    <span className="sb-hint">
                        {content.length}/{POST_LIMITS.contentMax}
                    </span>
                </div>
                <Button type="submit" size="sm" isLoading={busy} disabled={!content.trim()}>
                    {t("post.submit")}
                </Button>
            </div>
            <span className="sb-hint">{t("post.imageNote")}</span>
            <StatusBanner status={status} />
        </form>
    );
}
