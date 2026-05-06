import { useRef, useState } from "react";

export default function Exercise10End() {
  const videoRef = useRef(null);
  const inputRef = useRef(null);
  // useRef instead of useState: incrementing the count should NOT trigger a re-render.
  // The ref persists across renders but changing it is invisible to React.
  const clickCountRef = useRef(0);
  const [showCount, setShowCount] = useState(false);

  const handlePlay = () => {
    videoRef.current?.play();
  };

  const handlePause = () => {
    videoRef.current?.pause();
  };

  const handleFocusInput = () => {
    inputRef.current?.focus();
  };

  const handleIncrementClick = () => {
    clickCountRef.current += 1;
  };

  // Reading the ref and storing it in state triggers a render to display it.
  const handleShowCount = () => {
    setShowCount(clickCountRef.current);
  };

  return (
    <div className="max-w-2xl p-6">
      <h2 className="mb-6 text-2xl font-bold">Video Player</h2>

      <div className="space-y-4">
        <video
          ref={videoRef}
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          className="w-full rounded-lg"
        />

        <div className="flex gap-2">
          <button
            onClick={handlePlay}
            className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          >
            Play
          </button>
          <button
            onClick={handlePause}
            className="rounded-lg bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
          >
            Pause
          </button>
        </div>

        <div className="space-y-2 rounded-lg border p-4">
          <label className="block text-sm font-medium">Add a comment:</label>
          <input
            ref={inputRef}
            type="text"
            placeholder="Type your comment here..."
            className="w-full rounded-lg border p-2"
          />
          <button
            onClick={handleFocusInput}
            className="rounded-lg bg-green-500 px-4 py-2 text-white hover:bg-green-600"
          >
            Focus Input
          </button>
        </div>

        <div className="space-y-2 rounded-lg border p-4">
          <label className="block text-sm font-medium">Click Counter:</label>
          <div className="flex gap-2">
            <button
              onClick={handleIncrementClick}
              className="rounded-lg bg-purple-500 px-4 py-2 text-white hover:bg-purple-600"
            >
              Click Me
            </button>
            <button
              onClick={handleShowCount}
              className="rounded-lg bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
            >
              Show Count
            </button>
          </div>
          {/* `false` is the initial sentinel value meaning "not yet shown".
              Once the user clicks Show Count, showCount becomes a number (even 0),
              so `!== false` correctly shows it while hiding the line before any click. */}
          {showCount !== false && (
            <p className="text-sm text-gray-600">Total clicks: {showCount}</p>
          )}
        </div>
      </div>
    </div>
  );
}
