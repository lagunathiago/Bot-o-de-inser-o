import { useState, type ReactNode } from "react";
import {
  Captions,
  Camera,
  ChevronUp,
  Clapperboard,
  Film,
  LayoutTemplate,
  Redo2,
  Scissors,
  Undo2,
  Video,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

type TrackType = "subtitle" | "video" | "camera";

const timeMarks = [
  "00:00:00",
  "00:00:02",
  "00:00:04",
  "00:00:06",
  "00:00:08",
  "00:00:10",
  "00:00:12",
  "00:00:14",
  "00:00:16",
  "00:00:18",
];

const labels = {
  recording: "Grava\u00e7\u00e3o",
  editing: "Edi\u00e7\u00e3o",
  video: "V\u00eddeo",
  subtitle: "Legenda",
  camera: "Camera",
};

export function TimelineEditor() {
  const [open, setOpen] = useState(false);
  const [extraTracks, setExtraTracks] = useState<TrackType[]>([]);

  const addTrack = (type: TrackType) => {
    setExtraTracks((prev) => [...prev, type]);
    setOpen(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#141414] text-zinc-200">
      <div className="flex-1" />

      <div className="bg-[#1c1c1c]">
        <div className="flex border-b border-[#202020]">
          <div className="w-28 shrink-0 border-r border-[#202020]" />
          <div className="relative flex-1 overflow-hidden">
            <div className="flex h-5 items-end justify-between px-2 text-[9px] text-zinc-500">
              {timeMarks.map((time) => (
                <span key={time}>{time}</span>
              ))}
            </div>
            <div className="absolute left-1 top-0 h-2 w-2 rotate-45 bg-amber-400" />
            <div className="absolute left-[48%] top-0 flex flex-col items-center">
              <div className="h-2 w-2 rotate-45 bg-cyan-400" />
            </div>
          </div>
        </div>

        <div className="relative">
          <Track icon={<Film className="h-3 w-3" />} label="Slides">
            <div className="absolute inset-y-1.5 left-1 right-1 rounded-[2px] bg-[#262626]" />
          </Track>
          <Track icon={<LayoutTemplate className="h-3 w-3" />} label={labels.video}>
            <div className="absolute inset-y-1.5 left-1 right-1 rounded-[2px] bg-[#262626]" />
          </Track>
          <Track icon={<Captions className="h-3 w-3" />} label={labels.subtitle}>
            <div className="absolute inset-y-1.5 left-[8%] w-[26%] rounded-[2px] bg-[#262626]" />
            <div className="absolute inset-y-1.5 left-[36%] w-[24%] rounded-[2px] bg-[#262626]" />
            <div className="absolute inset-y-1.5 left-[62%] w-[28%] rounded-[2px] bg-[#262626]" />
          </Track>

          {extraTracks.map((track, index) => (
            <ExtraTrack key={`${track}-${index}`} type={track} />
          ))}

          <div className="pointer-events-none absolute inset-y-0 left-[calc(7rem+48%)] w-px bg-cyan-400/70" />

          <div className="flex h-9 items-stretch">
            <div className="flex w-28 shrink-0 items-center border-r border-[#202020] px-2">
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="group flex items-center gap-1.5 rounded px-1.5 py-1 text-[11px] text-zinc-500 transition-colors hover:bg-[#262626] hover:text-zinc-100"
                  >
                    <Clapperboard className="h-3.5 w-3.5" />
                    <span>Inserir</span>
                    <ChevronUp
                      className={`h-3 w-3 transition-transform ${open ? "" : "rotate-180"}`}
                    />
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  side="right"
                  align="end"
                  sideOffset={8}
                  className="w-32 border-[#2a2a2a] bg-[#1c1c1c] p-1 text-zinc-200"
                >
                  <InsertItem
                    icon={<Captions className="h-3.5 w-3.5" />}
                    label={labels.subtitle}
                    onClick={() => addTrack("subtitle")}
                  />
                  <InsertItem
                    icon={<Video className="h-3.5 w-3.5" />}
                    label={labels.video}
                    onClick={() => addTrack("video")}
                  />
                  <InsertItem
                    icon={<Camera className="h-3.5 w-3.5" />}
                    label={labels.camera}
                    onClick={() => addTrack("camera")}
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="flex-1" />
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-[#202020] px-2 py-1.5 text-[11px] text-zinc-400">
          <span>{labels.recording}</span>
          <span className="rounded bg-amber-400 px-2 py-0.5 text-[11px] font-medium text-black">
            {labels.editing}
          </span>
          <span className="text-zinc-700">|</span>
          <IconButton>
            <Scissors className="h-3.5 w-3.5" />
          </IconButton>
          <IconButton>
            <Undo2 className="h-3.5 w-3.5" />
          </IconButton>
          <IconButton>
            <Redo2 className="h-3.5 w-3.5" />
          </IconButton>
          <IconButton>
            <ZoomOut className="h-3.5 w-3.5" />
          </IconButton>
          <IconButton>
            <ZoomIn className="h-3.5 w-3.5" />
          </IconButton>
        </div>
      </div>
    </div>
  );
}

function ExtraTrack({ type }: { type: TrackType }) {
  if (type === "subtitle") {
    return (
      <Track icon={<Captions className="h-3 w-3" />} label={labels.subtitle}>
        <div className="absolute inset-y-1.5 left-1 right-1 rounded-[2px] bg-[#262626]" />
      </Track>
    );
  }

  if (type === "video") {
    return (
      <Track icon={<Video className="h-3 w-3" />} label={labels.video}>
        <div className="absolute inset-y-1.5 left-1 right-1 rounded-[2px] bg-[#262626]" />
      </Track>
    );
  }

  return (
    <Track icon={<Camera className="h-3 w-3" />} label={labels.camera}>
      <div className="absolute inset-y-1.5 left-1 right-1 rounded-[2px] bg-[#262626]" />
    </Track>
  );
}

function Track({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex h-9 items-stretch border-b border-[#202020]">
      <div className="flex w-28 shrink-0 items-center gap-2 border-r border-[#202020] px-3 text-[11px] text-zinc-300">
        <span className="text-zinc-400">{icon}</span>
        <span>{label}</span>
      </div>
      <div className="relative flex-1 bg-[#191919]">{children}</div>
    </div>
  );
}

function InsertItem({
  icon,
  label,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-[12px] hover:bg-[#262626]"
    >
      <span className="text-zinc-300">{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function IconButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="button"
      className="rounded p-1 text-zinc-400 hover:bg-[#262626] hover:text-zinc-200"
    >
      {children}
    </button>
  );
}
