/**
 * Placeholder shown while a project's details stream in. Mirrors the real
 * header layout (title, tagline, meta, buttons, phone frame) so content
 * doesn't jump when it arrives.
 */
export default function ProjectDetailSkeleton() {
  const block = "rounded-md bg-surface motion-safe:animate-pulse";

  return (
    <div aria-hidden="true">
      <div className="mt-10 grid items-center gap-12 md:grid-cols-[1fr_auto]">
        <div>
          <div className={`${block} h-10 w-3/4 sm:h-12`} />
          <div className={`${block} mt-5 h-5 w-full max-w-md`} />
          <div className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-3">
            {[0, 1].map((i) => (
              <div key={i}>
                <div className={`${block} h-3 w-12`} />
                <div className={`${block} mt-2 h-4 w-32`} />
              </div>
            ))}
          </div>
          <div className={`${block} mt-8 h-9 w-48`} />
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="w-44 rounded-[2.25rem] border border-border bg-surface p-2 sm:w-52">
            <div className="aspect-[9/19.5] rounded-[1.75rem] bg-background" />
          </div>
        </div>
      </div>

      <div className="mt-16 space-y-4 border-t border-border pt-12">
        <div className={`${block} h-6 w-32`} />
        <div className={`${block} h-4 w-full max-w-2xl`} />
        <div className={`${block} h-4 w-5/6 max-w-xl`} />
      </div>
    </div>
  );
}
