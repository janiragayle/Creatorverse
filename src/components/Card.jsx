// src/components/Card.jsx
import { Link } from "react-router-dom";
import { Instagram, Music, Linkedin, Globe } from "lucide-react"; // icons
import { toSafeUrl } from "../utils/url";

export default function Card({ creator, onDelete }) {
  if (!creator) return <p>Creator not found.</p>;

  const {
    id,
    name,
    description,
    imageURL,
    instagram,
    tiktok,
    linkedin,
    website,
  } = creator;

  const numericId = Number(id);
  const hasId = Number.isFinite(numericId);

  // Build social links with icons
  const socials = [
    { href: toSafeUrl(instagram), Icon: Instagram, label: "Instagram" },
    { href: toSafeUrl(tiktok),    Icon: Music,     label: "TikTok" },
    { href: toSafeUrl(linkedin),  Icon: Linkedin,  label: "LinkedIn" },
    { href: toSafeUrl(website),   Icon: Globe,     label: "Website" },
  ].filter(s => s.href);

  return (
    <article className="card">
      {hasId ? (
        <Link to={`/creators/${numericId}`} className="card-media">
          <img
            src={(imageURL || "").trim() || "https://i.pinimg.com/736x/2f/9d/e5/2f9de5bda0c32aa763a4d67844c29678.jpg"}
            alt={name || "Creator image"}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "https://i.pinimg.com/736x/2f/9d/e5/2f9de5bda0c32aa763a4d67844c29678.jpg";
            }}
          />
        </Link>
      ) : (
        <div className="card-media">
          <img
            src={(imageURL || "").trim() || "https://i.pinimg.com/736x/2f/9d/e5/2f9de5bda0c32aa763a4d67844c29678.jpg"}
            alt={name || "Creator image"}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "https://i.pinimg.com/736x/2f/9d/e5/2f9de5bda0c32aa763a4d67844c29678.jpg";
            }}
          />
        </div>
      )}

      <div className="card-body" style={{textAlign: 'center'}}>
        <h3 className="card-title">
          {hasId ? <Link to={`/creators/${numericId}`}>{name}</Link> : (name || "Creator")}
        </h3>

        {socials.length > 0 && (
          <div className="social-links" style={{ display: "flex", gap: 8, margin: "4px 0" }}>
            {socials.map(({ href, Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        )}

        <p className="card-desc">
          {(description || "").slice(0, 120)}
          {(description || "").length > 120 ? "…" : ""}
        </p>

        <div className="card-actions">
          {hasId ? (
            <>
              <Link className="btn btn-secondary" to={`/creators/${numericId}`}>View</Link>
              <Link className="btn" to={`/creators/${numericId}/edit`}>Edit</Link>
              <button className="btn btn-danger" onClick={() => onDelete?.(numericId)}>
                Delete
              </button>
            </>
          ) : (
            <span className="btn btn-secondary" aria-disabled>View</span>
          )}
        </div>
      </div>
    </article>
  );
}
