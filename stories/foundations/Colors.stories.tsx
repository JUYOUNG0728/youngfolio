import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Cluster, Guide, GuideText, GuideTitle, TokenValue } from "../ui";

const meta = {
  title: "Design System/Foundations/Colors",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "색은 styles/tokens.css의 시맨틱 토큰입니다. Tailwind의 bg-background, text-foreground, text-muted 등이 같은 변수를 읽습니다.",
      },
    },
  },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const groups = [
  {
    title: "Primary / Secondary",
    note: "Primary 버튼은 검정 면, secondary 버튼은 흰 면입니다. Hover에서 서로 반전됩니다.",
    items: [
      ["--color-primary", "Primary. bg-primary, text-primary"],
      ["--color-on-primary", "Primary 위의 글자"],
      ["--color-primary-hover", "Primary hover 면"],
      ["--color-secondary", "Secondary. bg-secondary"],
      ["--color-on-secondary", "Secondary 위의 글자"],
      ["--color-secondary-hover", "Secondary hover 면"],
    ],
  },
  {
    title: "Background / Surface",
    note: "페이지는 background, 밝은 섹션과 입력은 surface, 메뉴 패널은 surface-dark입니다.",
    items: [
      ["--color-background", "페이지 배경. bg-background"],
      ["--color-surface", "밝은 섹션, 입력. bg-surface"],
      ["--color-surface-dark", "메뉴 패널"],
      ["--color-hero", "홈 히어로 배경"],
    ],
  },
  {
    title: "Text",
    note: "어두운 면의 본문은 foreground, 보조는 muted와 subtle, 밝은 면의 본문은 inverse입니다.",
    items: [
      ["--color-foreground", "주요 텍스트. text-foreground"],
      ["--color-text-soft", "강조에 가까운 밝은 글자"],
      ["--color-text-secondary", "보조 텍스트. text-soft"],
      ["--color-text-muted", "설명. text-muted"],
      ["--color-text-subtle", "메타. text-subtle"],
      ["--color-text-disabled", "비활성. text-faint"],
      ["--color-text-inverse", "밝은 면의 글자. text-primary"],
    ],
  },
  {
    title: "Border",
    note: "구분선은 subtle, 카드 테두리는 faint입니다.",
    items: [
      ["--color-border", "기본 테두리. border-subtle"],
      ["--color-border-strong", "강한 테두리. border-faint"],
    ],
  },
  {
    title: "Accent / Semantic",
    note: "Accent와 info는 blue, success는 green, warning은 lime입니다. error는 토큰만 있습니다.",
    items: [
      ["--color-accent", "Accent"],
      ["--color-accent-hover", "Accent hover"],
      ["--color-accent-pressed", "Accent pressed"],
      ["--color-success", "Success"],
      ["--color-warning", "Warning"],
      ["--color-error", "Error"],
      ["--color-info", "Info"],
      ["--color-chat", "채팅 말풍선"],
      ["--color-focus", "Focus ring"],
    ],
  },
] as const;

function Swatch({ name, role }: { name: string; role: string }) {
  const needsEdge =
    /white|black|primary|secondary|text|border|background|foreground|surface|warning|soft|hero|focus/.test(
      name,
    );

  return (
    <figure style={{ width: 180 }}>
      <div
        style={{
          height: 88,
          borderRadius: "var(--radius-xl)",
          background: `var(${name})`,
          border: needsEdge ? "1px solid var(--gray-40)" : undefined,
        }}
      />
      <figcaption style={{ display: "grid", gap: 4, marginTop: 10 }}>
        <span className="caption2">{name}</span>
        <TokenValue name={name} />
        <span className="caption2 text-muted">{role}</span>
      </figcaption>
    </figure>
  );
}

function OverlaySwatch({ name, role }: { name: string; role: string }) {
  return (
    <figure style={{ width: 180 }}>
      <div
        style={{
          height: 88,
          borderRadius: "var(--radius-xl)",
          background: "linear-gradient(90deg, #ffffff 50%, #101010 50%)",
          overflow: "hidden",
        }}
      >
        <div style={{ height: "100%", background: `var(${name})` }} />
      </div>
      <figcaption style={{ display: "grid", gap: 4, marginTop: 10 }}>
        <span className="caption2">{name}</span>
        <span className="caption2 text-muted">{role}</span>
      </figcaption>
    </figure>
  );
}

export const Palette: Story = {
  render: () => (
    <Guide>
      <GuideTitle eyebrow="Foundation">Colors</GuideTitle>
      <GuideText>
        컴포넌트는 bg-background, text-foreground, text-muted, border-subtle처럼
        Tailwind에 연결된 시맨틱 색을 씁니다. 팔레트 hex를 컴포넌트에 다시 적지
        않습니다. Hover는 primary와 secondary가 반전되고, focus ring은
        --color-focus, disabled 투명도는 --opacity-disabled입니다.
      </GuideText>
      {groups.map((group) => (
        <section key={group.title} style={{ display: "grid", gap: 16 }}>
          <h3 className="h6">{group.title}</h3>
          <GuideText>{group.note}</GuideText>
          <Cluster>
            {group.items.map(([name, role]) => (
              <Swatch key={name} name={name} role={role} />
            ))}
          </Cluster>
        </section>
      ))}
      <section style={{ display: "grid", gap: 16 }}>
        <h3 className="h6">Overlay</h3>
        <GuideText>
          white/10 채팅 패널, white/15 구분선, white/20 아이콘 타일과 채팅
          테두리, white/30 진행 트랙, black/20 프로젝트 호버, black/80 메뉴
          스크림입니다.
        </GuideText>
        <Cluster>
          <OverlaySwatch name="--overlay-white-10" role="패널, 관리자 카드" />
          <OverlaySwatch name="--overlay-white-15" role="About 행 구분선" />
          <OverlaySwatch
            name="--overlay-white-20"
            role="채팅 테두리, 스킬 타일"
          />
          <OverlaySwatch name="--overlay-white-30" role="프로젝트 진행 트랙" />
          <OverlaySwatch name="--overlay-black-20" role="포스터 호버" />
          <OverlaySwatch name="--overlay-black-80" role="메뉴 배경" />
        </Cluster>
      </section>
    </Guide>
  ),
};
