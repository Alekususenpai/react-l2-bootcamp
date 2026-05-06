export default function Exercise5End() {
  const handleFormSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const { name, email, message, rating } = Object.fromEntries(formData);
    alert(
      `Thanks for your ${rating}-star feedback, ${name}!\n\nEmail: ${email}\nMessage: ${message}`
    );
    event.target.reset();
  };

  const handleLike = (event) => {
    alert(`You clicked: ${event.target.textContent}`);
  };

  const handleShare = (event) => {
    alert(`You clicked: ${event.target.textContent}`);
  };

  const handleSave = (event) => {
    alert(`You clicked: ${event.target.textContent}`);
  };

  const handleColorClick = (event) => {
    const color = event.currentTarget.value;
    alert(`You selected color: ${color}`);
  };

  return (
    <div className="p-6">
      <h2 className="mb-6 text-2xl font-bold">Feedback Widget</h2>

      <div className="space-y-6">
        <div className="rounded-lg border p-4">
          <h3 className="mb-4 text-lg font-semibold">Quick Actions</h3>
          <div className="space-x-2">
            <button
              onClick={handleLike}
              className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
            >
              👍 Like
            </button>
            <button
              onClick={handleShare}
              className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
            >
              🔗 Share
            </button>
            <button
              onClick={handleSave}
              className="rounded bg-purple-500 px-4 py-2 text-white hover:bg-purple-600"
            >
              💾 Save
            </button>
          </div>
        </div>

        <div className="rounded-lg border p-4">
          <h3 className="mb-4 text-lg font-semibold">Pick a Color</h3>
          <div className="flex gap-2">
            <button
              onClick={handleColorClick}
              value="red"
              aria-label="Select red color"
              className="h-12 w-12 rounded border-2 border-gray-300 bg-red-500 hover:border-gray-500"
            />
            <button
              onClick={handleColorClick}
              value="blue"
              aria-label="Select blue color"
              className="h-12 w-12 rounded border-2 border-gray-300 bg-blue-500 hover:border-gray-500"
            />
            <button
              onClick={handleColorClick}
              value="green"
              aria-label="Select green color"
              className="h-12 w-12 rounded border-2 border-gray-300 bg-green-500 hover:border-gray-500"
            />
            <button
              onClick={handleColorClick}
              value="yellow"
              aria-label="Select yellow color"
              className="h-12 w-12 rounded border-2 border-gray-300 bg-yellow-500 hover:border-gray-500"
            />
            <button
              onClick={handleColorClick}
              value="purple"
              aria-label="Select purple color"
              className="h-12 w-12 rounded border-2 border-gray-300 bg-purple-500 hover:border-gray-500"
            />
          </div>
        </div>

        <div className="rounded-lg border p-4">
          <h3 className="mb-4 text-lg font-semibold">Contact Form</h3>
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                defaultValue="John Doe"
                className="w-full rounded border p-2"
                required
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Your email"
                defaultValue="john.doe@example.com"
                className="w-full rounded border p-2"
                required
              />
            </div>
            <div>
              <label
                htmlFor="rating"
                className="mb-1 block text-sm font-medium"
              >
                Rating
              </label>
              <select
                id="rating"
                name="rating"
                defaultValue="5"
                className="w-full rounded border p-2"
                required
              >
                <option value="">Select rating...</option>
                <option value="1">1 Star</option>
                <option value="2">2 Stars</option>
                <option value="3">3 Stars</option>
                <option value="4">4 Stars</option>
                <option value="5">5 Stars</option>
              </select>
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Your feedback message"
                defaultValue="Great experience with your product!"
                className="h-20 w-full rounded border p-2"
                required
              />
            </div>
            <button
              type="submit"
              className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
            >
              Submit Feedback
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
