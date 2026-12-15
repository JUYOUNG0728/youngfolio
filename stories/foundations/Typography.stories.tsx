import { useEffect, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import useScreenWidth from "@/utils/useScreenWidth";

import { Guide, GuideText, GuideTitle, SpecTable } from "../ui";

const meta = {
  title: "Design System/Foundations/Typography",
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "글꼴은 Pretendard입니다. h1–h6, body1–body3, caption1–caption2, label1–label2가 스케일이고, 크기는 styles/tokens.css의 clamp()를 그대로 씁니다.",
      },
    },
  },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const scale = [
  [
    "Heading",
    "h1",
    "Display / hero",
    "clamp(4rem, 6.5vw + 0.75rem, 9rem)",
    "400",
    "0.92",
    "-0.045em",
  ],
  [
    "Heading",
    "h2",
    "Page title, statement",
    "clamp(2.5rem, 3.3vw + 0.7rem, 5rem)",
    "500",
    "1.12",
    "-0.035em",
  ],
  [
    "Heading",
    "h3",
    "Section title",
    "clamp(2rem, 2.6vw + 0.65rem, 3.75rem)",
    "600",
    "1.16",
    "-0.03em",
  ],
  [
    "Heading",
    "h4",
    "Card title, menu, marquee",
    "clamp(1.25rem, 1.15vw + 0.7rem, 2.25rem)",
    "600",
    "1.2",
    "-0.03em",
  ],
  [
    "Heading",
    "h5",
    "Panel title",
    "clamp(1.125rem, 0.55vw + 0.85rem, 1.75rem)",
    "600",
    "1.25",
    "-0.025em",
  ],
  [
    "Heading",
    "h6",
    "Item title",
    "clamp(1rem, 0.35vw + 0.85rem, 1.375rem)",
    "500",
    "1.3",
    "-0.02em",
  ],
  [
    "Body",
    "body1",
    "Lead copy",
    "clamp(1rem, 0.2vw + 0.9rem, 1.25rem)",
    "400",
    "1.7",
    "-0.02em",
  ],
  [
    "Body",
    "body2",
    "Chat, default reading",
    "clamp(1rem, 0.12vw + 0.92rem, 1.125rem)",
    "400",
    "1.65",
    "-0.02em",
  ],
  [
    "Body",
    "body3",
    "Lists, inputs, meta",
    "clamp(0.875rem, 0.1vw + 0.78rem, 1rem)",
    "400",
    "1.6",
    "-0.015em",
  ],
  [
    "Caption",
    "caption1",
    "Supporting note",
    "clamp(0.875rem, 0.1vw + 0.78rem, 1rem)",
    "400",
    "1.5",
    "-0.01em",
  ],
  [
    "Caption",
    "caption2",
    "Fine print",
    "clamp(0.75rem, 0.04vw + 0.7rem, 0.8125rem)",
    "400",
    "1.45",
    "-0.01em",
  ],
  [
    "Label",
    "label1",
    "Eyebrow",
    "clamp(0.75rem, 0.12vw + 0.68rem, 0.875rem)",
    "500",
    "1.4",
    "0.18em",
  ],
  [
    "Label",
    "label2",
    "UI chrome",
    "clamp(0.6875rem, 0.08vw + 0.64rem, 0.75rem)",
    "600",
    "1",
    "0.14em",
  ],
];

function LiveSample({ className, role }: { className: string; role: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [detail, setDetail] = useState("");
  const width = useScreenWidth();

  useEffect(() => {
    if (!ref.current) return;
    const computed = getComputedStyle(ref.current);
    setDetail(
      `${computed.fontSize} / line ${computed.lineHeight} / weight ${computed.fontWeight} / track ${computed.letterSpacing}`,
    );
  }, [width]);

  return (
    <div style={{ display: "grid", gap: 6 }}>
      <p className="caption2 text-muted">
        {className} · {role} · {detail || "measuring"} · viewport {width || "…"}
        px
      </p>
      <p ref={ref} className={className}>
        {className.startsWith("label")
          ? "YOUNGFOLIO"
          : "디자이너 최주영, YOUNGFOLIO"}
      </p>
    </div>
  );
}

export const Scale: Story = {
  render: () => (
    <div style={{ padding: 32 }}>
      <Guide>
        <GuideTitle eyebrow="Foundation">Typography</GuideTitle>
        <GuideText>
          html은 Pretendard, 16px입니다. 제목은 화면이 커져도 h1 144px, h3
          60px을 넘지 않고, 본문은 16px, 캡션은 12px 아래로 내려가지 않습니다.
          뷰포트 너비를 바꾸면 아래 샘플이 같은 토큰으로 다시 계산됩니다.
        </GuideText>
        <SpecTable
          headers={[
            "Group",
            "Class",
            "Role",
            "Size",
            "Weight",
            "Line",
            "Tracking",
          ]}
          rows={scale}
        />
        <GuideTitle>반응형 비교</GuideTitle>
        <GuideText>
          모바일(390), 태블릿(768), 데스크톱(1280–1920)은 별도 브레이크포인트
          글자가 아니라 하나의 clamp입니다. 이 프레임 너비가 곧 비교 화면입니다.
        </GuideText>
        <div style={{ display: "grid", gap: 28 }}>
          {scale.map((row) => (
            <LiveSample key={row[1]} className={row[1]} role={row[2]} />
          ))}
        </div>
      </Guide>
    </div>
  ),
};
