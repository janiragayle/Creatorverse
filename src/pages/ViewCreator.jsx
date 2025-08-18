// src/pages/ViewCreator.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getCreator, deleteCreator } from "../services/creator";
import { Instagram, Music, Linkedin, Globe } from "lucide-react";
import { toSafeUrl } from "../utils/url";

export default function ViewCreator() {
  const { id } = useParams();
  const numericId = Number(id);
  const nav = useNavigate();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (!Number.isFinite(numericId)) return; // guard
    (async () => {
      try {
        const data = await getCreator(numericId);
        setCreator(data);
      } catch (e) {
        setErr(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [numericId]);

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this creator?")) return;
    try {
      await deleteCreator(id);
      nav("/");
    } catch (e) {
      alert(`Failed to delete creator: ${e.message}`);
    }
  }

  if (loading) return <p>Loading...</p>;
  if (err) return <p style={{ color: "red" }}>Error: {err}</p>;
  if (!creator) return <p>Creator not found.</p>;

  const {
    name,
    imageURL,
    description,
    instagram,
    tiktok,
    linkedin,
    website,
  } = creator;

  // Build social links (only show ones that exist)
  const socialLinks = [
    { href: toSafeUrl(instagram), Icon: Instagram, label: "Instagram" },
    { href: toSafeUrl(tiktok),    Icon: Music,     label: "TikTok" },
    { href: toSafeUrl(linkedin),  Icon: Linkedin,  label: "LinkedIn" },
    { href: toSafeUrl(website),   Icon: Globe,     label: "Website" },
  ].filter(s => s.href);

  return (
    <article className="detail">
      <img
        className="detail-image"
        src={imageURL?.trim() || "https://i.pinimg.com/736x/2f/9d/e5/2f9de5bda0c32aa763a4d67844c29678.jpg"}
        alt={name || "Creator image"}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "https://i.pinimg.com/736x/2f/9d/e5/2f9de5bda0c32aa763a4d67844c29678.jpg";
        }}
      />

      <div className="detail-body">
        <h1>{name}</h1>

        {socialLinks.length > 0 && (
          <div className="social-links" style={{ display: "flex", gap: 8, margin: "6px 0" }}>
            {socialLinks.map(({ href, Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                <Icon size={20} />
              </a>
            ))}
          </div>
        )}

        <p>{(description || "").trim() || "No description yet."}</p>

        <div className="actions">
          <Link className="btn" to={`/creators/${id}/edit`}>Edit</Link>
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
          <Link className="btn btn-secondary" to="/">Back to Creators</Link>
        </div>
      </div>
    </article>
  );
}
