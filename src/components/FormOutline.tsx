import type { FormKind } from "@/lib/easywork";

const box = "rounded-xl border bg-white";
const field = `${box} border-[#e5eff2]`;
const button = "rounded-full bg-violet/35 motion-safe:animate-pulse";

/**
 * The empty boxes and the button of an Easywork form, where that form draws them, shown behind its see-through frame
 * until the form is there: it then fills in instead of appearing late. No words, nothing to press, and unseen by
 * screen readers. The places go by the frame's own width, like FRAME_HEIGHT (src/lib/easywork.ts): after a change to a
 * form's questions, words or sizes, measure both again. A small difference only shows for a moment.
 */
export function FormOutline({ form }: { form: FormKind }) {
  const boxes = (n: number, cls: string) => Array.from({ length: n }, (_, i) => <span key={i} className={cls} />);
  return (
    <div aria-hidden="true" data-outline={form} className="easywork-outline pointer-events-none absolute inset-0 overflow-hidden">
      {form === "hero" && (
        <>
          <div className="absolute inset-x-1 top-[23px] grid gap-x-4 gap-y-[24.8px] @min-[352px]:grid-cols-2">{boxes(5, `${field} h-11`)}</div>
          <span className={`${button} absolute inset-x-1 top-[449px] h-12 @min-[352px]:top-[296px] @min-[370px]:top-[276px] @min-[415px]:top-[261px] @min-[480px]:top-[246px]`} />
        </>
      )}
      {form === "callback" && (
        <>
          <div className="absolute inset-x-1 top-[28.6px] grid gap-x-5 gap-y-[36.6px] @min-[350px]:grid-cols-2 @min-[350px]:gap-x-6">
            {boxes(2, `${field} h-12`)}
            <span className={`${field} h-12 @min-[350px]:col-span-2`} />
          </div>
          <span className={`${button} absolute right-1 top-[489px] h-12 w-[211px] @min-[300px]:top-[437px] @min-[350px]:top-[336px] @min-[400px]:top-[317px] @min-[740px]:top-[301px]`} />
        </>
      )}
      {form === "quote" && (
        <div className="absolute inset-0 rounded-3xl border border-[#d9dadb] bg-white">
          <div className="absolute inset-x-[21px] top-[222px] grid gap-x-[15px] gap-y-[36.6px] @min-[328px]:top-[198px] @min-[350px]:top-[201px] @min-[380px]:inset-x-[23px] @min-[380px]:top-[183px] @min-[420px]:grid-cols-2 @min-[440px]:inset-x-7 @min-[440px]:top-[188px] @min-[540px]:top-[160px] @min-[744px]:top-[131px]">
            {boxes(6, `${box} h-[46px] border-[#b7babf]`)}
          </div>
          <span className={`${button} absolute inset-x-[21px] bottom-[83px] h-[54px] @min-[380px]:inset-x-[23px] @min-[440px]:inset-x-7`} />
        </div>
      )}
    </div>
  );
}
