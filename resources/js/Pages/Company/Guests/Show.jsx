import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Show({ guest }) {
    const [media, setMedia] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [preview, setPreview] = useState(null);
    const [selected, setSelected] = useState([]);

    useEffect(() => {
        fetchMedia();
    }, []);

    const fetchMedia = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                `/api/media/guest/${guest.id}`
            );

            setMedia(response.data.media ?? response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const uploadFiles = async (files) => {
        const selectedFiles = Array.from(files);

        if (!selectedFiles.length) return;

        const formData = new FormData();

        formData.append('guest_id', guest.id);

        selectedFiles.forEach((file) => {
            formData.append('files[]', file);
        });

        try {
            setUploading(true);
            setProgress(0);

            await axios.post(
                '/api/media/upload',
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },

                    onUploadProgress: (event) => {
                        const percent = Math.round(
                            (event.loaded * 100) / event.total
                        );

                        setProgress(percent);
                    },
                }
            );

            await fetchMedia();
        } catch (error) {
            console.error(error);
            alert('Upload failed.');
        } finally {
            setUploading(false);
            setProgress(0);
        }
    };

    const deleteMedia = async (id) => {
        if (!confirm('A je e sigurt që do ta fshish këtë media?')) return;

        try {
            await axios.delete(`/api/media/${id}`);

            setMedia((prev) =>
                prev.filter((item) => item.id !== id)
            );

            setSelected((prev) =>
                prev.filter((itemId) => itemId !== id)
            );
        } catch (error) {
            console.error(error);
            alert('Delete failed.');
        }
    };

    const toggleVisibility = async (item) => {
        try {
            await axios.patch(
                `/api/media/${item.id}/visibility`,
                {
                    is_visible: !item.is_visible,
                }
            );

            setMedia((prev) =>
                prev.map((mediaItem) =>
                    mediaItem.id === item.id
                        ? {
                              ...mediaItem,
                              is_visible:
                                  !mediaItem.is_visible,
                          }
                        : mediaItem
                )
            );
        } catch (error) {
            console.error(error);
            alert('Visibility update failed.');
        }
    };

    const downloadMedia = (id) => {
        window.open(
            `/api/media/${id}/download`,
            '_blank'
        );
    };

    const toggleSelect = (id) => {
        setSelected((prev) =>
            prev.includes(id)
                ? prev.filter(
                      (itemId) => itemId !== id
                  )
                : [...prev, id]
        );
    };

    const deleteSelected = async () => {
        if (!selected.length) return;

        if (
            !confirm(
                `A je e sigurt që do t'i fshish ${selected.length} media?`
            )
        ) {
            return;
        }

        try {
            await Promise.all(
                selected.map((id) =>
                    axios.delete(`/api/media/${id}`)
                )
            );

            setMedia((prev) =>
                prev.filter(
                    (item) =>
                        !selected.includes(item.id)
                )
            );

            setSelected([]);
        } catch (error) {
            console.error(error);
            alert('Multi delete failed.');
        }
    };

    const getFileUrl = (item) => {
        return item.file_url || item.url;
    };

    return (
        <div className="min-h-screen bg-[#0B1120] p-6 text-white">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div>
                    <h1 className="text-4xl font-black">
                        {guest.name}
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Premium Media Manager
                    </p>
                </div>

                {selected.length > 0 && (
                    <button
                        onClick={deleteSelected}
                        className="rounded-2xl bg-red-500 px-6 py-3 font-bold text-white transition hover:bg-red-400"
                    >
                        Delete Selected (
                        {selected.length})
                    </button>
                )}
            </div>

            <div
                onDragOver={(e) =>
                    e.preventDefault()
                }
                onDrop={(e) => {
                    e.preventDefault();

                    uploadFiles(
                        e.dataTransfer.files
                    );
                }}
                className="mb-8 rounded-3xl border border-dashed border-violet-400/40 bg-white/5 p-8 shadow-2xl shadow-violet-900/20"
            >
                <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                    <div>
                        <h2 className="text-2xl font-bold">
                            Upload Media
                        </h2>

                        <p className="mt-2 text-slate-400">
                            Drag & drop
                            photos/videos here or
                            select files.
                        </p>
                    </div>

                    <label className="cursor-pointer rounded-2xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500">
                        Select Files

                        <input
                            type="file"
                            multiple
                            accept="image/*,video/*"
                            className="hidden"
                            onChange={(e) =>
                                uploadFiles(
                                    e.target.files
                                )
                            }
                        />
                    </label>
                </div>

                {uploading && (
                    <div className="mt-6">
                        <div className="mb-2 flex justify-between text-sm text-slate-300">
                            <span>
                                Uploading...
                            </span>

                            <span>
                                {progress}%
                            </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-white/10">
                            <div
                                className="h-full rounded-full bg-violet-500 transition-all"
                                style={{
                                    width: `${progress}%`,
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>

            {loading ? (
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300">
                    Loading media...
                </div>
            ) : media.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-slate-400">
                    No media uploaded yet.
                </div>
            ) : (
                <div className="columns-1 gap-6 md:columns-2 xl:columns-4">
                    {media.map((item) => (
                        <div
                            key={item.id}
                            className="group mb-6 break-inside-avoid overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-violet-400/40"
                        >
                            <div className="relative overflow-hidden bg-black">
                                <input
                                    type="checkbox"
                                    checked={selected.includes(
                                        item.id
                                    )}
                                    onChange={() =>
                                        toggleSelect(
                                            item.id
                                        )
                                    }
                                    className="absolute left-4 top-4 z-10 h-5 w-5 cursor-pointer accent-violet-500"
                                />

                                <button
                                    onClick={() =>
                                        toggleVisibility(
                                            item
                                        )
                                    }
                                    className={`absolute right-4 top-4 z-10 rounded-full px-3 py-1 text-xs font-bold ${
                                        item.is_visible
                                            ? 'bg-emerald-500 text-white'
                                            : 'bg-slate-700 text-white'
                                    }`}
                                >
                                    {item.is_visible
                                        ? 'Visible'
                                        : 'Hidden'}
                                </button>

                                {item.file_type ===
                                'photo' ? (
                                    <img
                                        src={getFileUrl(
                                            item
                                        )}
                                        alt={
                                            item.original_name
                                        }
                                        className="w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <video
                                        src={getFileUrl(
                                            item
                                        )}
                                        className="w-full object-cover"
                                    />
                                )}
                            </div>

                            <div className="p-5">
                                <h3 className="truncate font-semibold">
                                    {
                                        item.original_name
                                    }
                                </h3>

                                <div className="mt-2 flex items-center justify-between text-sm text-slate-400">
                                    <span className="capitalize">
                                        {
                                            item.file_type
                                        }
                                    </span>

                                    <span>
                                        {item.is_visible
                                            ? 'Guest can view'
                                            : 'Private'}
                                    </span>
                                </div>

                                <div className="mt-5 grid grid-cols-3 gap-2">
                                    <button
                                        onClick={() =>
                                            setPreview(
                                                item
                                            )
                                        }
                                        className="rounded-xl bg-violet-600 px-3 py-2 text-sm font-bold text-white transition hover:bg-violet-500"
                                    >
                                        Preview
                                    </button>

                                    <button
                                        onClick={() =>
                                            downloadMedia(
                                                item.id
                                            )
                                        }
                                        className="rounded-xl bg-slate-800 px-3 py-2 text-sm font-bold text-white transition hover:bg-slate-700"
                                    >
                                        Download
                                    </button>

                                    <button
                                        onClick={() =>
                                            deleteMedia(
                                                item.id
                                            )
                                        }
                                        className="rounded-xl bg-red-500 px-3 py-2 text-sm font-bold text-white transition hover:bg-red-400"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {preview && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
                    <div className="relative w-full max-w-6xl rounded-3xl border border-white/10 bg-[#0B1120] p-4 shadow-2xl">
                        <button
                            onClick={() =>
                                setPreview(null)
                            }
                            className="absolute right-4 top-4 z-10 rounded-full bg-white px-4 py-2 font-bold text-black"
                        >
                            ✕
                        </button>

                        <div className="mb-4 pr-16">
                            <h2 className="truncate text-xl font-bold">
                                {
                                    preview.original_name
                                }
                            </h2>

                            <p className="text-sm text-slate-400">
                                {
                                    preview.file_type
                                }
                            </p>
                        </div>

                        {preview.file_type ===
                        'video' ? (
                            <video
                                src={getFileUrl(
                                    preview
                                )}
                                controls
                                autoPlay
                                className="max-h-[75vh] w-full rounded-2xl object-contain"
                            />
                        ) : (
                            <img
                                src={getFileUrl(
                                    preview
                                )}
                                alt={
                                    preview.original_name
                                }
                                className="max-h-[75vh] w-full rounded-2xl object-contain"
                            />
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}