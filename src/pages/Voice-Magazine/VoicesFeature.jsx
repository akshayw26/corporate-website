import VoiceMagazine from "../../components/voiceMagazine";

export default function VoicesFeature() {
  return (
    <>
      <section className="px-6 sm:px-10 lg:px-20 mb-12 md:mb-14 lg:mb-16 mt-16">
        {/* Label */}
        <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-prism-purple ">
          <span className="w-5 sm:w-6 h-[3px] bg-prism-orange rounded"></span>
          Voices Magazine
        </div>
        {/* Voice Magazine */}
      </section>

      <VoiceMagazine />
    </>
  );
}
