import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ImagePlus, UploadCloud } from "lucide-react";
import api, { getAuthConfig, resolveImageUrl } from "../api/client";
import PageLoader from "../components/PageLoader";
import { useAuth } from "../context/AuthContext";
import { conditions, statusOptions } from "../utils/constants";
import { formatCurrency } from "../utils/formatters";

const initialState = {
  title: "",
  author: "",
  price: "",
  condition: "Good",
  description: "",
  image: "",
  course: "",
  university: "",
  location: "",
  status: "available"
};

function SellBookPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(Boolean(id));
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const isEditing = Boolean(id);

  useEffect(() => {
    if (!id) {
      return;
    }

    const fetchBook = async () => {
      try {
        const { data } = await api.get(`/books/${id}`);
        setFormData({
          title: data.title || "",
          author: data.author || "",
          price: data.price || "",
          condition: data.condition || "Good",
          description: data.description || "",
          image: data.image || "",
          course: data.course || "",
          university: data.university || "",
          location: data.location || "",
          status: data.status || "available"
        });
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load this listing.");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      setUploading(true);
      setError("");

      const payload = new FormData();
      payload.append("image", file);

      const { data } = await api.post("/upload", payload, {
        ...getAuthConfig(token),
        headers: {
          ...getAuthConfig(token).headers,
          "Content-Type": "multipart/form-data"
        }
      });

      setFormData((current) => ({ ...current, image: data.imageUrl }));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      if (isEditing) {
        await api.put(`/books/${id}`, formData, getAuthConfig(token));
      } else {
        await api.post("/books", formData, getAuthConfig(token));
      }

      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to save this listing.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="page-shell">
        <PageLoader message="Loading your listing..." />
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="glass-card p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">
            {isEditing ? "Update Listing" : "Sell a Book"}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold text-slate-900">
            {isEditing ? "Refresh your listing" : "Create a listing that buyers trust"}
          </h1>
          <p className="mt-3 max-w-2xl text-slate-500">
            Add clear details, the right condition tag, and a strong cover photo so students can quickly decide.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">Book title</span>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(event) => setFormData((current) => ({ ...current, title: event.target.value }))}
                  className="input-field"
                  required
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">Author</span>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(event) => setFormData((current) => ({ ...current, author: event.target.value }))}
                  className="input-field"
                  required
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">Price</span>
                <input
                  type="number"
                  min="0"
                  value={formData.price}
                  onChange={(event) => setFormData((current) => ({ ...current, price: event.target.value }))}
                  className="input-field"
                  required
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">Condition</span>
                <select
                  value={formData.condition}
                  onChange={(event) =>
                    setFormData((current) => ({ ...current, condition: event.target.value }))
                  }
                  className="input-field"
                >
                  {conditions.map((condition) => (
                    <option key={condition} value={condition}>
                      {condition}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">Status</span>
                <select
                  value={formData.status}
                  onChange={(event) => setFormData((current) => ({ ...current, status: event.target.value }))}
                  className="input-field"
                >
                  {statusOptions.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">Course</span>
                <input
                  type="text"
                  value={formData.course}
                  onChange={(event) => setFormData((current) => ({ ...current, course: event.target.value }))}
                  className="input-field"
                  placeholder="B.Tech CSE Semester 4"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">University</span>
                <input
                  type="text"
                  value={formData.university}
                  onChange={(event) =>
                    setFormData((current) => ({ ...current, university: event.target.value }))
                  }
                  className="input-field"
                  placeholder="Delhi University"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600">Pickup location</span>
              <input
                type="text"
                value={formData.location}
                onChange={(event) => setFormData((current) => ({ ...current, location: event.target.value }))}
                className="input-field"
                placeholder="North Campus, Library Gate"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600">Description</span>
              <textarea
                rows="6"
                value={formData.description}
                onChange={(event) => setFormData((current) => ({ ...current, description: event.target.value }))}
                className="input-field resize-none"
                placeholder="Mention edition, highlights, notes, cover wear, or bundled books."
                required
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600">Image URL</span>
              <input
                type="text"
                value={formData.image}
                onChange={(event) => setFormData((current) => ({ ...current, image: event.target.value }))}
                className="input-field"
                placeholder="Paste an image URL or upload a file below"
              />
            </label>

            <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-brand-100 p-3 text-brand-700">
                    <UploadCloud className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Upload cover image</p>
                    <p className="text-sm text-slate-500">JPG, PNG, or WEBP up to 2MB.</p>
                  </div>
                </div>
                <label className="secondary-button cursor-pointer gap-2">
                  <ImagePlus className="h-4 w-4" />
                  {uploading ? "Uploading..." : "Choose image"}
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            </div>

            {error && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            )}

            <button type="submit" className="primary-button w-full" disabled={submitting}>
              {submitting ? "Saving listing..." : isEditing ? "Update listing" : "Publish listing"}
            </button>
          </form>
        </div>

        <aside className="space-y-6">
          <div className="glass-card p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">Preview</p>
            <div className="mt-5 overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white">
              <img
                src={resolveImageUrl(formData.image)}
                alt={formData.title || "Preview"}
                className="h-72 w-full object-cover"
              />
              <div className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-heading text-2xl font-bold text-slate-900">
                      {formData.title || "Your book title"}
                    </h2>
                    <p className="text-sm text-slate-500">{formData.author || "Author name"}</p>
                  </div>
                  <p className="rounded-2xl bg-brand-50 px-3 py-2 font-heading text-xl font-bold text-brand-700">
                    {formatCurrency(formData.price)}
                  </p>
                </div>
                <p className="text-sm leading-7 text-slate-600">
                  {formData.description || "Your listing description will appear here."}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default SellBookPage;
