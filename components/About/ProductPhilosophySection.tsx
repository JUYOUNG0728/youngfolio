"use client";

import { useEffect, useRef, useState } from "react";
import InfinityChrome from "@/components/About/InfinityChrome";

const paragraphs = [
  [
    {
      text: "디자이너는 복잡한 정보와 기능을 사용자가 이해하기 쉬운 경험으로 바꾸는 일을 한다고 생각합니다.",
      emphasis: true,
    },
    {
      text: " 웹사이트든 앱이든 어떤 제품이라도 마찬가지입니다. 각기 다른 목적과 특성을 가진 서비스의 정보를 사용자가 필요한 순간에 자연스럽게 찾고 이용할 수 있도록 만드는 거죠. 하지만 가장 중요한 건 단순히 사용하기 편한 서비스를 만드는 데 그치지 않는 것이라고 생각합니다. ",
    },
    {
      text: "사용자가 미처 불편하다고 생각하지 못했던 부분까지 발견하고, 이전에는 당연하게 여겼던 과정을 더 나은 방식으로 바꾸는 것이죠.",
      emphasis: true,
    },
    {
      text: " 예를 들면, 잘 정리된 서랍 같은 거예요. 물건을 새로 사지 않아도 필요한 것을 바로 찾을 수 있고, 한 번 익숙해지면 굳이 다른 정리 방법을 찾을 이유가 없어지니까요.",
    },
  ],
  [
    {
      text: "여러 프로젝트를 거쳐오면서 저도 그런 디자인을 하고 싶었습니다.",
      emphasis: true,
    },
    {
      text: " 처음부터 특별하다고 느껴지는 디자인보다는 사용할수록 편리함을 느끼고, 자연스럽게 익숙해지는 경험을 만들고 싶었습니다. 그러기 위해서는 ",
    },
    {
      text: "사용자가 어떤 과정에서 망설이고 불편을 느끼는지 가능한 명확하게 파악하고, 눈에 잘 띄지 않는 작은 부분이라도 더 나은 방향으로 바꿀 수 있는 선택",
      emphasis: true,
    },
    {
      text: "을 끊임없이 내리는 것이 중요합니다.",
    },
  ],
];

function QuoteMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-6 w-6 text-gray-30"
    >
      <path
        d="M 9 16.5 C 13.971 16.5 18 12.806 18 8.25 C 18 3.694 13.971 0 9 0 C 4.029 0 0 3.694 0 8.25 C 0 10.354 0.859 12.273 2.273 13.731 C 2.705 14.177 3.014 14.769 2.859 15.371 C 2.688 16.038 2.368 16.646 1.936 17.156 C 2.092 17.184 2.25 17.206 2.41 17.221 C 2.604 17.24 2.801 17.25 3 17.25 C 4.282 17.25 5.47 16.848 6.445 16.163 C 7.255 16.382 8.113 16.5 9 16.5 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(3 3.75)"
      />
    </svg>
  );
}

export default function ProductPhilosophySection() {
  const objectRef = useRef<HTMLDivElement>(null);
  const [objectActive, setObjectActive] = useState(false);

  useEffect(() => {
    const node = objectRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setObjectActive(entry.isIntersecting),
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-black px-[16px] py-24 text-white md:px-[30px] md:py-32 lg:px-[140px] lg:py-40">
      <div className="mx-auto flex w-full max-w-[50rem] flex-col items-center">
        <div
          ref={objectRef}
          aria-hidden="true"
          className="about-rise relative"
          style={{
            width: "clamp(180px, 26vw, 380px)",
            aspectRatio: "16 / 10",
            marginBottom: "clamp(14px, 2.4vh, 30px)",
          }}
        >
          <div className="absolute inset-0">
            <InfinityChrome active={objectActive} />
          </div>
        </div>
        <h2 className="about-rise text-center text-[1.65rem] font-semibold leading-[1.4] tracking-[-0.03em] text-white md:text-[2.15rem] md:leading-[1.35] lg:text-[2.6rem]">
          사람과 서비스 사이의 문제를 발견하고,
          <br />더 나은 경험으로 연결하는 프로덕트 UI/UX 디자이너입니다.
        </h2>
        <p
          className="about-rise mt-6 max-w-[38rem] text-center text-[0.95rem] font-medium leading-[1.7] text-gray-30 md:mt-8 md:text-lg lg:text-xl lg:leading-[1.65]"
          style={{ animationDelay: "120ms" }}
        >
          사용자의 필요를 이해하고 서비스가 선택받는 이유를 고민하며, 기술과
          디자인을 연결해 저만의 디자인 방향을 찾아가고 있습니다.
        </p>

        <div
          className="about-rise mt-14 w-full rounded-[18px] border border-white/15 bg-black p-6 text-left md:mt-16 md:p-8 lg:mt-20"
          style={{ animationDelay: "240ms" }}
        >
          <QuoteMark />
          <div className="mt-4 flex flex-col gap-6 text-[0.95rem] font-medium leading-[1.7] text-gray-30 md:gap-7 md:text-[1.125rem] md:leading-[1.6]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph[0].text.slice(0, 12)}>
                {paragraph.map((part) =>
                  part.emphasis ? (
                    <span key={part.text} className="text-white">
                      {part.text}
                    </span>
                  ) : (
                    <span key={part.text}>{part.text}</span>
                  ),
                )}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
