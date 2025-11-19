export default function VideoScroller({ videos }) {
  return (
    <div className="overflow-x-auto flex gap-4 py-4 px-4">
      {videos.map((v,i) => (
        <div key={i} className="min-w-[260px]">
          <video controls className="w-full h-44 object-cover rounded">
            <source src={v.src} type="video/mp4" />
          </video>
          <div className="text-sm mt-2">{v.title}</div>
        </div>
      ))}
    </div>
  );
}
