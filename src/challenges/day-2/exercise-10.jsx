export default function Exercise10() {
  return (
    <div className="max-w-2xl p-6">
      <h2 className="mb-6 text-2xl font-bold">Video Player</h2>

      <div className="space-y-4">
        <video
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          className="w-full rounded-lg"
        />

        <div className="flex gap-2">
          <button className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
            Play
          </button>
          <button className="rounded-lg bg-gray-500 px-4 py-2 text-white hover:bg-gray-600">
            Pause
          </button>
        </div>

        <div className="space-y-2 rounded-lg border p-4">
          <label className="block text-sm font-medium">Add a comment:</label>
          <input
            type="text"
            placeholder="Type your comment here..."
            className="w-full rounded-lg border p-2"
          />
          <button className="rounded-lg bg-green-500 px-4 py-2 text-white hover:bg-green-600">
            Focus Input
          </button>
        </div>

        <div className="space-y-2 rounded-lg border p-4">
          <label className="block text-sm font-medium">Click Counter:</label>
          <div className="flex gap-2">
            <button className="rounded-lg bg-purple-500 px-4 py-2 text-white hover:bg-purple-600">
              Click Me
            </button>
            <button className="rounded-lg bg-orange-500 px-4 py-2 text-white hover:bg-orange-600">
              Show Count
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
