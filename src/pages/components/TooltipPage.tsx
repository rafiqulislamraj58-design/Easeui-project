import CodeBlock from "@/components/Personal/CodeBlock";
import { Tooltip, Button } from "@/components";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const TooltipPage = () => {
  const basicUsageCode = `
import { Tooltip, Button } from "@/components"

<Tooltip content="This is a top dark tooltip!" position="top" variant="dark">
  <Button variant="primary" size="sm">Top Tooltip</Button>
</Tooltip>

<Tooltip content="This is a bottom light tooltip!" position="bottom" variant="light">
  <Button variant="secondary" size="sm">Bottom Tooltip</Button>
</Tooltip>`;

  const propsData = [
    {
      prop: "content",
      type: "React.ReactNode",
      default: "-",
      description: "The text or content to display inside the tooltip popup.",
    },
    {
      prop: "position",
      type: '"top" | "bottom" | "left" | "right"',
      default: '"top"',
      description: "The placement position of the tooltip relative to the child element.",
    },
    {
      prop: "variant",
      type: '"dark" | "light"',
      default: '"dark"',
      description: "The visual color style variant of the tooltip.",
    },
    {
      prop: "delay",
      type: "number",
      default: "-",
      description: "Optional delay time before showing the tooltip.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Tooltip
        </p>
        <p className="text-lg text-gray-600">
          A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold" style={{ color: "var(--text-color)" }}>
          Usage
        </h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex gap-4 flex-wrap items-center">
            <Tooltip content="Top Dark Tooltip" position="top" variant="dark">
              <Button variant="primary" size="sm">
                Top (Dark)
              </Button>
            </Tooltip>

            <Tooltip content="Bottom Light Tooltip" position="bottom" variant="light">
              <Button variant="secondary" size="sm">
                Bottom (Light)
              </Button>
            </Tooltip>

            <Tooltip content="Left Side Tooltip" position="left" variant="dark">
              <Button variant="outline" size="sm">
                Left
              </Button>
            </Tooltip>

            <Tooltip content="Right Side Tooltip" position="right" variant="dark">
              <Button variant="dark" size="sm">
                Right
              </Button>
            </Tooltip>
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

export default TooltipPage;