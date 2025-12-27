export const ProjectHero = () => {
  return (
    <div className="relative py-20 text-center overflow-hidden">
      <div className="modern-container relative z-10">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="modern-heading mb-6">
            Our <span className="text-gradient">Projects</span>
          </h1>
          <p className="modern-subheading max-w-2xl mx-auto">
            From experimental scripts to deployed applications, explore what our
            community is building. Real world problems, real world solutions.
          </p>
        </div>
      </div>

      {/* Subtle background glow specific to this section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-primary/20 blur-[100px] rounded-full pointer-events-none -z-10" />
    </div>
  );
};
