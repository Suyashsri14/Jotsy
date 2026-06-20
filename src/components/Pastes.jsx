import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Pastes = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLocaleLowerCase()),
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  function handleShare(paste) {
    const sharedUrl = `${window.location.origin}/pastes/${paste._id}`;
    if (navigator.share) {
      navigator.share({ title: paste.title, text: "Check out this paste", url: sharedUrl });
      toast.success("Shared Successfully !!");
    } else {
      toast.error("Failed to share");
    }
  }

  const btnBase = {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "12px",
    fontWeight: "500",
    padding: "5px 12px",
    borderRadius: "999px",
    border: "1px solid transparent",
    cursor: "pointer",
    transition: "all 0.18s ease",
    textDecoration: "none",
  };

  const btnStyles = {
    delete: {
      ...btnBase,
      background: "rgba(202, 27, 11, 0.88)",
      border: "1px solid rgba(247, 242, 241, 0.25)",
      color: "#ffffff",
    },
    edit: {
      ...btnBase,
      background: "rgba(59, 17, 185, 0.18)",
      border: "1px solid rgba(255, 255, 255, 0.25)",
      color: "#ffffff",
    },
    view: {
      ...btnBase,
      background: "rgba(11, 145, 163, 0.94)",
      border: "1px solid rgba(253, 253, 253, 0.25)",
      color: "#ffffff",
    },
    copy: {
      ...btnBase,
      background: "rgb(240, 207, 20)",
      border: "1px solid rgb(255, 255, 254)",
      color: "#ffffff",
    },
    share: {
      ...btnBase,
      background: "rgba(70, 236, 19, 0.88)",
      border: "1px solid rgba(253, 253, 253, 0.25)",
      color: "#ffffff",
    },
  };

  return (
    <div
      className="min-h-screen px-6 py-10"
      style={{
        background: `
          radial-gradient(ellipse at 20% 10%, rgba(134,170,120,0.18) 0%, transparent 55%),
          radial-gradient(ellipse at 80% 80%, rgba(101,141,110,0.14) 0%, transparent 50%),
          linear-gradient(160deg, #0f1a12 0%, #111810 40%, #0d1510 100%)
        `,
      }}
    >
      {/* Ambient blobs */}
      <div
        className="pointer-events-none fixed top-[-80px] left-[-60px] w-[340px] h-[340px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #6b9e6b 0%, transparent 70%)", filter: "blur(48px)" }}
      />
      <div
        className="pointer-events-none fixed bottom-[-60px] right-[-40px] w-[280px] h-[280px] rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, #8aac72 0%, transparent 70%)", filter: "blur(40px)" }}
      />

      {/* Page heading */}
      <div className="mb-7">
        <h2 className="text-2xl font-bold tracking-tight" style={{ color: "#d4e8c2", letterSpacing: "-0.3px" }}>
           Your Jots
        </h2>
        <p className="text-sm mt-1" style={{ color: "#6a8a5a" }}>
          {pastes.length} {pastes.length === 1 ? "entry" : "entries"} saved
        </p>
      </div>

      {/* Search */}
      <input
        className="w-full max-w-lg rounded-xl p-3 pl-4 text-sm mb-8 focus:outline-none transition-all duration-200"
        style={{
          background: "rgba(20, 32, 18, 0.75)",
          border: "1px solid rgba(120, 160, 100, 0.25)",
          color: "#ddeece",
          backdropFilter: "blur(8px)",
          boxShadow: "0 2px 16px rgba(60,100,50,0.18), inset 0 1px 0 rgba(150,200,120,0.06)",
        }}
        onFocus={(e) => {
          e.target.style.border = "1px solid rgba(140,190,110,0.5)";
          e.target.style.boxShadow = "0 0 0 3px rgba(100,160,80,0.12), 0 2px 16px rgba(60,100,50,0.22)";
        }}
        onBlur={(e) => {
          e.target.style.border = "1px solid rgba(120, 160, 100, 0.25)";
          e.target.style.boxShadow = "0 2px 16px rgba(60,100,50,0.18), inset 0 1px 0 rgba(150,200,120,0.06)";
        }}
        type="search"
        placeholder="Search jots.."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Cards */}
      <div className="flex flex-col gap-4">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div
              key={paste._id}
              style={{
                background: "rgba(16, 26, 14, 0.78)",
                border: "1px solid rgba(120, 160, 100, 0.18)",
                borderRadius: "14px",
                backdropFilter: "blur(10px)",
                boxShadow: "0 4px 24px rgba(20, 50, 15, 0.3), inset 0 1px 0 rgba(140,190,100,0.05)",
                padding: "18px 20px 14px",
              }}
            >
              {/* Title */}
              <p className="text-base font-semibold mb-2" style={{ color: "#d0ffa1", letterSpacing: "-0.1px" }}>
                {paste.title || "Untitled"}
              </p>

              {/* Content preview */}
              <p
                className="text-sm font-mono leading-relaxed mb-4 line-clamp-3"
                style={{ color: "#ffffff", borderLeft: "2px solid rgba(120,160,80,0.25)", paddingLeft: "12px" }}
              >
                {paste.content}
              </p>

              {/* Footer row — date left, buttons right */}
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs" style={{ color: "#89ec58" }}>
                  {paste.createAt ? new Date(paste.createAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""}
                </span>

                <div className="flex items-center gap-2">
                  {/* Delete */}
                  <button onClick={() => handleDelete(paste._id)} style={btnStyles.delete}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
                    </svg>
                   
                  </button>

                  {/* Edit */}
                  <Link to={`/?pasteId=${paste._id}`} style={btnStyles.edit}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                    
                  </Link>

                  {/* View */}
                  <Link to={`/pastes/${paste._id}`} style={btnStyles.view}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                    </svg>
                    
                  </Link>

                  {/* Copy */}
                  <button
                    style={btnStyles.copy}
                    onClick={() => { navigator.clipboard.writeText(paste.content); toast("Copied to clipboard"); }}
                  >
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                    </svg>
                    
                  </button>

                  {/* Share */}
                  <button style={btnStyles.share} onClick={() => handleShare(paste)}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                    </svg>
                    
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-center mt-10" style={{ color: "#4a6a3a" }}>
            No Jots Found
          </p>
        )}
      </div>
    </div>
  );
};

export default Pastes;