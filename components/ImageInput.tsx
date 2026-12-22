"use client";
import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { uploadImage } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import { Spinner } from "@/components/Loading";

// Image picker: upload a file (signed Cloudinary upload via the server)
// or paste an image URL. If uploads are not configured on the server,
// an honest message shows and the URL box still works.
export default function ImageInput({ value, onChange }: {
  value: string[]; onChange: (urls: string[]) => void;
}) {
  const { t } = useLanguage();
  const [url, setUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const full = value.length >= 4;

  function addUrl() {
    const clean = url.trim();
    if (!/^https:\/\/\S+$/.test(clean)) { toast.error(t.x.invalidImageUrl); return; }
    onChange([...value, clean].slice(0, 4));
    setUrl("");
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) { toast.error(t.x.invalidImageUrl); return; }
    setUploading(true);
    try {
      const uploaded = await uploadImage(file);
      onChange([...value, uploaded].slice(0, 4));
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <span className="block text-sm font-semibold">{t.x.imagesLabel}</span>
      <p className="text-xs text-slate-500 mt-1">{t.x.imageHelp}</p>
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {value.map((u) => (
            <span key={u} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={u} alt="" className="h-20 w-auto rounded-xl border border-slate-200 object-cover" />
              <button
                type="button"
                aria-label={t.x.removeImage}
                onClick={() => onChange(value.filter((x) => x !== u))}
                className="absolute -top-2 -end-2 bg-red-600 text-white rounded-full w-6 h-6 text-xs font-bold"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-2 mt-3">
        <label className="sr-only" htmlFor="image-url">{t.x.addImageUrl}</label>
        <input
          id="image-url" className="input min-w-0" placeholder={t.x.imageUrlPlaceholder}
          value={url} onChange={(e) => setUrl(e.target.value)} disabled={full}
        />
        <button type="button" className="btn2 whitespace-nowrap" onClick={addUrl} disabled={full}>
          {t.x.addImageUrl}
        </button>
        <button
          type="button" className="btn2 whitespace-nowrap" disabled={full || uploading}
          onClick={() => fileRef.current?.click()}
        >
          {uploading && <Spinner className="h-4 w-4" />}
          {uploading ? t.x.uploading : t.x.uploadImage}
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} aria-label={t.x.uploadImage} />
      </div>
    </div>
  );
}
