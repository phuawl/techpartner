import { ArrowDown } from "lucide-react";
import { operatingModel } from "@/content/company";
import { Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

const { nodes } = operatingModel;

type BoxProps = {
  x: number;
  y: number;
  tag: string;
  title: string[];
  detail: string[];
  emphasis?: boolean;
};

function DiagramBox({ x, y, tag, title, detail, emphasis }: BoxProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="250"
        height="160"
        rx="8"
        fill={emphasis ? "#0b192b" : "#ffffff"}
        stroke={emphasis ? "#38beb6" : "#c7d2dc"}
        strokeWidth={emphasis ? 1.5 : 1}
      />
      {emphasis && <rect x="22" width="206" height="2" fill="#38beb6" />}
      <text x="22" y="36" className="font-mono" fontSize="11.5" letterSpacing="1.6" fill={emphasis ? "#38beb6" : "#0f766e"}>
        {tag}
      </text>
      {title.map((line, i) => (
        <text key={i} x="22" y={64 + i * 21} fontSize="17" fontWeight="700" fill={emphasis ? "#ffffff" : "#0b192b"}>
          {line}
        </text>
      ))}
      {detail.map((line, i) => (
        <text
          key={i}
          x="22"
          y={64 + title.length * 21 + 10 + i * 18}
          fontSize="13.5"
          fill={emphasis ? "#a9b8c7" : "#596b7c"}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function Label({ x, y, children, anchor = "middle" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize="13"
      fontWeight="600"
      fill="#142332"
      stroke="#f6f8fa"
      strokeWidth="6"
      paintOrder="stroke"
      strokeLinejoin="round"
    >
      {children}
    </text>
  );
}

function DesktopDiagram() {
  return (
    <svg
      viewBox="0 0 1160 520"
      className="h-auto w-full"
      role="img"
      aria-labelledby="opmodel-svg-title opmodel-svg-desc"
    >
      <title id="opmodel-svg-title">Operating model diagram</title>
      <desc id="opmodel-svg-desc">
        The international technology vendor provides product, pricing and approvals to Asia Technology Partners, which
        returns pipeline, forecasts and market feedback. Asia Technology Partners leads demand generation and
        opportunity management with Asia-Pacific enterprise customers, and recruits and activates regional partners, who
        provide local procurement and delivery to customers. Technical validation, demonstrations, proofs of concept and
        implementation remain with the vendor or its appointed technical partners.
      </desc>
      <defs>
        <marker id="arrow-teal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#0f766e" />
        </marker>
        <marker id="arrow-slate" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#596b7c" />
        </marker>
      </defs>

      {/* Technical track: vendor → customers (dashed) */}
      <path d="M125,180 V62 H902" fill="none" stroke="#596b7c" strokeWidth="1.5" strokeDasharray="5 6" markerEnd="url(#arrow-slate)" />
      <Label x={515} y={52}>Technical validation · demos · proofs of concept · implementation</Label>

      {/* Vendor ⇄ ATP */}
      <path d="M252,238 H462" fill="none" stroke="#0f766e" strokeWidth="1.75" markerEnd="url(#arrow-teal)" />
      <Label x={360} y={226}>Product, pricing, approvals</Label>
      <path d="M468,284 H256" fill="none" stroke="#0f766e" strokeWidth="1.75" markerEnd="url(#arrow-teal)" />
      <Label x={360} y={306}>Pipeline, forecasts, feedback</Label>

      {/* ATP → customers / partners */}
      <path d="M722,228 C815,228 810,120 902,120" fill="none" stroke="#0f766e" strokeWidth="1.75" markerEnd="url(#arrow-teal)" />
      <Label x={815} y={166}>Demand generation</Label>
      <Label x={815} y={182}>& opportunity management</Label>
      <path d="M722,292 C815,292 810,400 902,400" fill="none" stroke="#0f766e" strokeWidth="1.75" markerEnd="url(#arrow-teal)" />
      <Label x={815} y={344}>Recruitment, activation</Label>
      <Label x={815} y={360}>& joint pipeline</Label>

      {/* Partners → customers */}
      <path d="M1035,330 V198" fill="none" stroke="#596b7c" strokeWidth="1.5" markerEnd="url(#arrow-slate)" />
      <Label x={1035} y={262}>Local procurement</Label>
      <Label x={1035} y={278}>& delivery</Label>

      <DiagramBox
        x={0}
        y={180}
        tag="YOUR COMPANY"
        title={["International", "technology vendor"]}
        detail={["Product, pricing, technical", "validation and support"]}
      />
      <DiagramBox
        x={470}
        y={180}
        tag="REGIONAL EXTENSION"
        title={["Asia Technology", "Partners"]}
        detail={["Strategy, demand generation,", "opportunities and partners"]}
        emphasis
      />
      <DiagramBox
        x={910}
        y={30}
        tag="BUYERS"
        title={["Asia-Pacific enterprise", "customers"]}
        detail={["CIOs, CTOs, CISOs, platform", "leaders and procurement"]}
      />
      <DiagramBox
        x={910}
        y={330}
        tag="CHANNEL"
        title={["Regional partners"]}
        detail={["Distributors, resellers and", "system integrators"]}
      />
    </svg>
  );
}

function MobileNode({ title, detail, emphasis }: { title: string; detail: string; emphasis?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-lg border p-5",
        emphasis ? "on-dark border-teal bg-midnight text-white" : "border-line-strong bg-white",
      )}
    >
      <p className={cn("font-bold", emphasis ? "text-white" : "text-midnight")}>{title}</p>
      <p className={cn("mt-1 text-sm leading-relaxed", emphasis ? "text-mist" : "text-ink-muted")}>{detail}</p>
    </div>
  );
}

function MobileConnector({ children, dashed }: { children: string; dashed?: boolean }) {
  return (
    <div className="flex items-center gap-3 py-2 pl-5">
      <span
        aria-hidden="true"
        className={cn("h-10 border-l-2", dashed ? "border-dashed border-ink-muted" : "border-teal-ink")}
      />
      <ArrowDown aria-hidden="true" className={cn("-ml-[1.15rem] mt-8 size-4", dashed ? "text-ink-muted" : "text-teal-ink")} />
      <span className="text-sm font-semibold text-ink">{children}</span>
    </div>
  );
}

function MobileDiagram() {
  return (
    <div>
      <MobileNode title={nodes.vendor.title} detail={nodes.vendor.detail} />
      <MobileConnector>Product, pricing and approvals ⇄ pipeline and forecasts</MobileConnector>
      <MobileNode title={nodes.atp.title} detail={nodes.atp.detail} emphasis />
      <MobileConnector>Demand generation and opportunity management</MobileConnector>
      <MobileNode title={nodes.customers.title} detail={nodes.customers.detail} />
      <div className="my-5 border-t border-line" />
      <MobileNode title={nodes.atp.title} detail="Partner development" emphasis />
      <MobileConnector>Recruitment, activation and joint pipeline</MobileConnector>
      <MobileNode title={nodes.partners.title} detail={nodes.partners.detail} />
      <MobileConnector>Local procurement and delivery to customers</MobileConnector>
      <div className="my-5 border-t border-line" />
      <MobileNode title={nodes.vendor.title} detail="Technical track, directly or via appointed partners" />
      <MobileConnector dashed>Technical validation, demos, PoCs and implementation</MobileConnector>
      <MobileNode title={nodes.customers.title} detail={nodes.customers.detail} />
    </div>
  );
}

export function OperatingModelSection() {
  return (
    <Section tone="canvas" labelledBy="opmodel-title">
      <Container>
        <SectionHeading
          id="opmodel-title"
          eyebrow="Operating model"
          title="Your regional commercial extension."
          intro="We drive regional commercial development on your behalf. Detailed technical validation and implementation stay with your team or your appointed technical partners — so customers always get product expertise from the people who build it."
        />

        <div className="mt-14 rounded-lg border border-line bg-canvas">
          <div className="hidden p-6 lg:block xl:p-10">
            <DesktopDiagram />
          </div>
          <div className="p-5 sm:p-8 lg:hidden">
            <MobileDiagram />
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-line bg-white px-6 py-4 text-sm text-ink-muted xl:px-10">
            <span className="flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-8 bg-teal-ink" />
              Commercial development — led by us
            </span>
            <span className="flex items-center gap-3">
              <span aria-hidden="true" className="w-8 border-t-2 border-dashed border-ink-muted" />
              Technical validation and delivery — led by your team or appointed partners
            </span>
            <span className="flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-8 bg-ink-muted" />
              Local fulfilment through partners
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
          {operatingModel.responsibilities.map((group, i) => (
            <div key={group.owner} className="bg-white p-7">
              <h3 className="flex items-center gap-3 text-lg font-bold text-midnight">
                <span
                  aria-hidden="true"
                  className={cn("size-2.5 rotate-45", i === 0 ? "bg-teal-ink" : i === 1 ? "bg-midnight" : "bg-ink-muted")}
                />
                {group.owner}
              </h3>
              <MarkerList items={group.items} className="mt-5 text-[0.9375rem] text-ink" />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
