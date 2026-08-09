export function PathProgress({
  total,
  current,
  answered,
}: {
  total: number;
  current: number;
  answered: boolean[];
}) {
  return (
    <div className="flex items-center">
      {Array.from({ length: total }).map((_, i) => {
        const isCurrent = i === current;
        const isDone = answered[i];
        return (
          <div key={i} className="flex items-center">
            <div
              className={[
                "flex h-2.5 w-2.5 shrink-0 rounded-full transition-colors",
                isCurrent
                  ? "h-3 w-3 bg-violet ring-4 ring-violet/20"
                  : isDone
                    ? "bg-violet"
                    : "bg-line",
              ].join(" ")}
            />
            {i < total - 1 && (
              <div
                className={[
                  "h-px w-4 transition-colors sm:w-6",
                  isDone ? "bg-violet/40" : "bg-line",
                ].join(" ")}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
