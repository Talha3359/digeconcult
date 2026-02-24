import VideoPlayer from '@/components/VideoPlayer';
import { videos } from '@/data/videos';

export default function VideosPage() {
    return (
        <div className="container-custom py-12">
            <div className="mb-12">
                <h1 className="text-5xl font-bold mb-4">Videos</h1>
                <p className="text-xl text-gray-600 max-w-3xl">
                    Watch in-depth explorations of technology, digital economy, and cultural trends.
                </p>
            </div>

            <div className="editorial-grid">
                {videos.map((video) => (
                    <div key={video.id} className="card">
                        <VideoPlayer
                            videoId={video.youtubeId}
                            title={video.title}
                            thumbnail={video.thumbnail}
                        />
                        <div className="p-6">
                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                {video.category}
                            </span>
                            <h3 className="text-xl font-bold mt-2 mb-2">{video.title}</h3>
                            <p className="text-gray-600 text-sm mb-4">{video.description}</p>
                            <div className="flex items-center justify-between text-xs text-gray-500">
                                <span>{new Date(video.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                <span>{video.duration}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
