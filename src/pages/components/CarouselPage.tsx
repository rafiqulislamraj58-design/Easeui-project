import { Carousel } from "@/components";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const CarouselPage = () => {
  const basicUsageCode = `
import { Carousel } from "@/components"

const slides = [
  <div key="1" className="w-full h-48 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">Slide One</div>,
  <div key="2" className="w-full h-48 bg-purple-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">Slide Two</div>,
  <div key="3" className="w-full h-48 bg-pink-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">Slide Three</div>
];

<Carousel items={slides} autoPlay={true} interval={3000} showArrows={true} showDots={true} />`;

  const propsData = [
    {
      prop: "items",
      type: "React.ReactNode[]",
      default: "[]",
      description: "Array of slide elements or components to be displayed inside the carousel.",
    },
    {
      prop: "autoPlay",
      type: "boolean",
      default: "false",
      description: "Enables automatic sliding through items at a set interval.",
    },
    {
      prop: "interval",
      type: "number",
      default: "3000",
      description: "Time duration in milliseconds between automatic slide transitions.",
    },
    {
      prop: "showArrows",
      type: "boolean",
      default: "true",
      description: "Shows previous and next navigation arrows on the sides.",
    },
    {
      prop: "showDots",
      type: "boolean",
      default: "true",
      description: "Shows bottom pagination dot indicators for manual navigation.",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Additional custom class names for wrapper styling.",
    },
  ];

  const demoSlides = [
    <div key="1" className="w-full h-52 bg-indigo-600 rounded-xl flex flex-col items-center justify-center text-white space-y-2 shadow-inner">
      <h3 className="text-2xl font-bold">Slide One</h3>
      <p className="text-sm text-indigo-200">EaseUI Modern Carousel Component</p>
    </div>,
    <div key="2" className="w-full h-52 bg-purple-600 rounded-xl flex flex-col items-center justify-center text-white space-y-2 shadow-inner">
      <h3 className="text-2xl font-bold">Slide Two</h3>
      <p className="text-sm text-purple-200">Smooth GSAP Powered Transitions</p>
    </div>,
    <div key="3" className="w-full h-52 bg-pink-600 rounded-xl flex flex-col items-center justify-center text-white space-y-2 shadow-inner">
      <h3 className="text-2xl font-bold">Slide Three</h3>
      <p className="text-sm text-pink-200">Fully Responsive & Customizable</p>
    </div>,
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Carousel
        </p>
        <p className="text-lg text-gray-600">
          A dynamic slider component that cycles through a collection of elements, images, or cards with smooth transitions and navigation controls.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold" style={{ color: "var(--text-color)" }}>
          Usage
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full max-w-xl mx-auto">
            <Carousel 
              items={demoSlides} 
              autoPlay={true} 
              interval={3500} 
              showArrows={true} 
              showDots={true} 
            />
          </div>
        </ComponentDemo>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold" style={{ color: "var(--text-color)" }}>
          API Reference
        </h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default CarouselPage;