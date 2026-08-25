import { Layout } from "@/components";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const LayoutPage = () => {
  const basicUsageCode = `
import { Layout } from "@/components"

<Layout variant="default" className="p-4">
  <h3 className="text-xl font-bold">Default Layout Content</h3>
</Layout>`;

  const centeredUsageCode = `
import { Layout } from "@/components"

<Layout variant="centered" className="p-6 text-center">
  <h3 className="text-xl font-bold">Centered Content</h3>
</Layout>`;

  const propsData = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "-",
      description: "The content or nested components to display inside the layout wrapper.",
    },
    {
      prop: "variant",
      type: '"default" | "centered" | "sidebar"',
      default: '"default"',
      description: "The structural style variant of the layout container.",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Additional custom class names for styling customization.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-3">
        <div className="flex items-center gap-3">
          <p
            className="text-4xl font-bold tracking-tight"
            style={{ color: "var(--text-color)" }}
          >
            Layout
          </p>
          <span className="px-3 py-1 text-xs font-semibold bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20">
            Structure
          </span>
        </div>
        <p className="text-lg text-gray-400 leading-relaxed">
          A structural container component used to wrap page contents, manage sections, and handle responsive layouts cleanly with built-in transition support.
        </p>
      </header>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold" style={{ color: "var(--text-color)" }}>
          Default Usage
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="w-full border border-slate-700/50 rounded-xl overflow-hidden bg-slate-900/40 shadow-xl">
            <Layout variant="default" className="p-6 space-y-2">
              <h3 className="text-xl font-bold text-foreground">Default Layout Container</h3>
              <p className="text-sm text-blue-200">This area is standard flow-wrapped inside the Layout component.</p>
            </Layout>
          </div>
        </ComponentDemo>
      </section>

   
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold" style={{ color: "var(--text-color)" }}>
          Centered Variant
        </h2>
        <ComponentDemo code={centeredUsageCode}>
          <div className="w-full h-48 border border-slate-700/50 rounded-xl overflow-hidden bg-slate-900/40 shadow-xl flex items-center justify-center">
            <Layout variant="centered" className="p-6 text-center space-y-2">
              <h3 className="text-xl font-bold text-foreground">Centered Layout</h3>
              <p className="text-sm to-blue-400">Perfect for auth pages, splash screens, or modals.</p>
            </Layout>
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

export default LayoutPage;