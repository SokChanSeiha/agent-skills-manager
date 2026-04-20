"use client"; // This directive is required because useActionState is a React Hook

export default function Error({
    error,
    reset,
}: {
    error: Error;
    reset: () => void;
}) {
    return (
        <div className="text-center py-16 ">
            <h2>Something went wrong!!!</h2>
            <p className="text-red-500">{error.message}</p>
            <button onClick={reset} className="btn btn-primary">
                Try again
            </button>
        </div>
    )
}