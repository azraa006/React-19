import { useState } from "react";

const Comment = () => {



    const [data, setData] = useState({ name: "", comment: "" })
    const [Submitdata, setSubmitData] = useState([])

    const isDisabled = !data.name.trim() || !data.comment.trim();

    return (
        <>
            <div className="min-h-screen bg-gray-50 py-10">
                <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-6">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-6">Leave a comment</h2>

                    <form
                        className="space-y-4"
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (!data.name.trim() || !data.comment.trim()) return;
                            setSubmitData((prev) => [
                                ...prev,
                                { name: data.name.trim(), comment: data.comment.trim() },
                            ]);
                            setData({ name: "", comment: "" });
                        }}
                    >
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Your name"
                                value={data.name}
                                onChange={(e) => {
                                    setData((prev) => ({ ...prev, name: e.target.value }))
                                }}
                                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                        </div>

                        <div>
                            <label htmlFor="comment" className="block text-sm font-medium text-gray-700">Comment</label>
                            <textarea
                                id="comment"
                                rows={4}
                                placeholder="Write something nice..."
                                value={data.comment}
                                onChange={(e) => {
                                    setData((prev) => ({ ...prev, comment: e.target.value }))
                                }}
                                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={isDisabled}
                                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white font-medium shadow-sm hover:bg-indigo-700 active:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Submit
                            </button>
                        </div>
                    </form>

                    {Submitdata.length > 0 && (
                        <div className="mt-8">
                            <h3 className="text-lg font-medium text-gray-800 mb-3">Comments</h3>
                            <ul className="space-y-3">
                                {Submitdata.map((item, index) => (
                                    <li key={index} className="border border-gray-200 rounded-xl p-4 hover:shadow-sm transition">
                                        <div className="flex items-center gap-3">
                                            <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold">
                                                {item.name?.[0]?.toUpperCase() || "?"}
                                            </div>
                                            <p className="font-medium text-gray-900">{item.name || "Anonymous"}</p>
                                        </div>
                                        <p className="mt-2 text-gray-700">{item.comment}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}
export default Comment;