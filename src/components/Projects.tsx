import InfiniteMenu from './InfiniteMenu';

interface ProjectsProps {
  id: string;
  mountWebGL: boolean;
}

const projectItems = [
  {
    image: 'https://res.cloudinary.com/drf2yvjlh/image/upload/v1783101436/Screenshot_2026-07-03_232207_x5isgm.png',
    link: 'https://nxthub.vercel.app/',
    title: 'NxtHub',
    description: 'Manage Campaigns & Influencers in One Place. Streamline your marketing workflow, track performance, and scale your brand with NxtHubs powerful management'
  },
  {
    image: 'https://res.cloudinary.com/drf2yvjlh/image/upload/v1783102217/Screenshot_2026-07-03_233955_vsucof.png',
    link: 'https://vigneshfooddash.niat.tech/',
    title: 'Food Dash',
    description: 'A user-friendly website interface for browsing and ordering local food.'
  },
  {
    image: 'https://res.cloudinary.com/drf2yvjlh/image/upload/v1783102529/Screenshot_2026-07-03_234455_qtuwyz.png',
    link: 'https://www.cmrschoollalgadimalakpet.com/',
    title: 'CMR School Lalgadi',
    description: 'Official website of CMR School, Lalgadimalakpet, Malakpet.'
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_ncVr91uK1no5MxMcUDIdHSmAWdykteaHRb4N0KUueA6PDqIL0DxSzuA&s=10',
    link: 'https://mlr-school.vercel.app/',
    title: 'MLR School Medchal',
    description: 'Official website of MLR school, Medchal'
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSDVFYTHA-3QLsl87Heg35MlbvYct9zC96FVtBd6PLlJI_2tfQJg-Jpqjc&s=10',
    link: 'https://cmrec.ac.in/',
    title: 'CMREC Collage Website',
    description: 'Official website of CMREC collage'
  }
];

export default function Projects({ id, mountWebGL }: ProjectsProps) {
  return (
    <section id={id} className="relative py-24 px-6 w-full min-h-screen flex flex-col items-center justify-center bg-black text-white border-t border-neutral-900 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-[98%] max-w-[98%]">
        <div className="flex items-center gap-3 mb-6 justify-center">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="text-[10px] font-mono tracking-[0.25em] text-blue-400 uppercase font-semibold">03 / PORTFOLIO</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black tracking-wide mb-12 font-sans text-center">MY PROJECTS</h2>

        {/* InfiniteMenu container. Expanded width and 750px height */}
        <div className="w-full h-[750px] border border-neutral-800/60 rounded-3xl bg-neutral-950/40 overflow-hidden relative shadow-2xl backdrop-blur-md">
          {mountWebGL && <InfiniteMenu items={projectItems} scale={1.1} />}
        </div>
      </div>
    </section>
  );
}
