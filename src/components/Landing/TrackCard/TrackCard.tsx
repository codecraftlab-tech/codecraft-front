import { TrackCardProps } from "@/interfaces/TrackCardProps";

export function TrackCard({ track, index }: TrackCardProps) {
  return (
    <div
      key={index}
      className={`rounded-xl px-12 py-6 ${track.color} text-black font-inter shadow-lg flex items-center gap-4 hover:scale-105 transition-transform cursor-pointer`}
    >
      <img
        src={track.icon}
        alt={track.name}
        className="w-16 h-16 object-contain"
      />
      <div>
        <h2 className="font-semibold text-normal pb-1">{track.name}</h2>
        <p className="text-small">{track.quantity} Unidades</p>
      </div>
    </div>
  );
}
