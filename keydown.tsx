import React, { useState, useEffect } from "react";

function KeyTracker() {
  const [key, setKey] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKey(e.key);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div>
      <h2>⌨️ Phím bạn vừa nhấn:</h2>
      {key ? (
        <div
          style={{
            fontSize: "48px",
            border: "2px dashed black",
            display: "inline-block",
            padding: "20px",
            borderRadius: "10px",
            marginTop: "20px",
          }}
        >
          [{key.toUpperCase()}]
        </div>
      ) : (
        <p>Hãy nhấn một phím bất kỳ...</p>
      )}
    </div>
  );
}

export default KeyTracker;
