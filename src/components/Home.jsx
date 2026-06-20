/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      setTitle(paste.title);
      setValue(paste.content);
    }
  }, [pasteId]);

  function createPaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createAt: new Date().toString(),
    };
    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div
      className="min-h-screen px-6 py-10"
      style={{
        background: `
          radial-gradient(ellipse at 20% 10%, rgba(134,170,120,0.18) 0%, transparent 55%),
          radial-gradient(ellipse at 80% 80%, rgba(101,141,110,0.14) 0%, transparent 50%),
          radial-gradient(ellipse at 60% 30%, rgba(180,160,110,0.10) 0%, transparent 45%),
          linear-gradient(160deg, #0f1a12 0%, #111810 40%, #0d1510 100%)
        `,
      }}
    >
      {/* Soft ambient blob — top left */}
      <div
        className="pointer-events-none fixed top-[-80px] left-[-60px] w-[340px] h-[340px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #6b9e6b 0%, transparent 70%)",
          filter: "blur(48px)",
        }}
      />
      {/* Soft ambient blob — bottom right */}
      <div
        className="pointer-events-none fixed bottom-[-60px] right-[-40px] w-[280px] h-[280px] rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, #8aac72 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Title */}
      <div className="mb-9">
        <h1
          className="text-3xl font-bold tracking-tight"
          style={{ color: "#d4e8c2", letterSpacing: "-0.5px" }}
        >
          Jotsy
        </h1>
        <p className="text-sm mt-1" style={{ color: "#6a8a5a" }}>
          Write your thoughts...
        </p>
      </div>

      {/* Input row */}
      <div className="flex items-center gap-3">
        <input
          className="w-[70%] rounded-xl border p-3 pl-4 text-sm font-medium transition-all duration-200 focus:outline-none"
          style={{
            background: "rgba(20, 32, 18, 0.75)",
            border: "1px solid rgba(120, 160, 100, 0.25)",
            color: "#ddeece",
            backdropFilter: "blur(8px)",
            boxShadow:
              "0 2px 16px rgba(60,100,50,0.18), inset 0 1px 0 rgba(150,200,120,0.06)",
          }}
          onFocus={(e) => {
            e.target.style.border = "1px solid rgba(140,190,110,0.5)";
            e.target.style.boxShadow =
              "0 0 0 3px rgba(100,160,80,0.12), 0 2px 16px rgba(60,100,50,0.22), inset 0 1px 0 rgba(150,200,120,0.06)";
          }}
          onBlur={(e) => {
            e.target.style.border = "1px solid rgba(120, 160, 100, 0.25)";
            e.target.style.boxShadow =
              "0 2px 16px rgba(60,100,50,0.18), inset 0 1px 0 rgba(150,200,120,0.06)";
          }}
          type="text"
          placeholder="Enter the title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={createPaste}
          className="rounded-full font-semibold text-sm px-6 py-2.5 transition-all duration-200 active:scale-95 whitespace-nowrap"
          style={{
            background: "rgba(90,140,75,0.85)",
            color: "#e8f5dc",
            border: "1px solid rgba(140,190,100,0.35)",
            boxShadow:
              "0 4px 18px rgba(70,120,55,0.35), inset 0 1px 0 rgba(200,240,160,0.15)",
            backdropFilter: "blur(6px)",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "rgba(100,155,82,0.95)";
            e.target.style.boxShadow =
              "0 6px 24px rgba(70,120,55,0.5), inset 0 1px 0 rgba(200,240,160,0.2)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "rgba(90,140,75,0.85)";
            e.target.style.boxShadow =
              "0 4px 18px rgba(70,120,55,0.35), inset 0 1px 0 rgba(200,240,160,0.15)";
          }}
        >
          {pasteId ? "Update my Jots" : "Create my Jots"}
        </button>
      </div>

      {/* Textarea */}
      <div className="mt-4">
        <textarea
          className="w-full rounded-xl p-4 text-sm font-mono leading-relaxed resize-none transition-all duration-200 focus:outline-none"
          style={{
            background: "rgba(16, 26, 14, 0.80)",
            border: "1px solid rgba(120, 160, 100, 0.2)",
            color: "#cce0b8",
            backdropFilter: "blur(10px)",
            boxShadow:
              "0 4px 32px rgba(30,60,25,0.35), inset 0 1px 0 rgba(140,190,100,0.05), inset 0 -1px 0 rgba(0,0,0,0.2)",
          }}
          onFocus={(e) => {
            e.target.style.border = "1px solid rgba(140,190,110,0.4)";
            e.target.style.boxShadow =
              "0 0 0 3px rgba(100,160,80,0.10), 0 4px 32px rgba(30,60,25,0.4), inset 0 1px 0 rgba(140,190,100,0.06)";
          }}
          onBlur={(e) => {
            e.target.style.border = "1px solid rgba(120, 160, 100, 0.2)";
            e.target.style.boxShadow =
              "0 4px 32px rgba(30,60,25,0.35), inset 0 1px 0 rgba(140,190,100,0.05), inset 0 -1px 0 rgba(0,0,0,0.2)";
          }}
          value={value}
          placeholder="Enter the content here.."
          rows={15}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Home;