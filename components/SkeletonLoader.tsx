export default function SkeletonLoader() {
    return (
        <div className="card">
            <div className="skeleton h-48 w-full" />
            <div className="p-6 space-y-3">
                <div className="skeleton h-4 w-20" />
                <div className="skeleton h-6 w-full" />
                <div className="skeleton h-6 w-3/4" />
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-2/3" />
                <div className="flex justify-between mt-4">
                    <div className="skeleton h-3 w-24" />
                    <div className="skeleton h-3 w-32" />
                </div>
            </div>
        </div>
    );
}
