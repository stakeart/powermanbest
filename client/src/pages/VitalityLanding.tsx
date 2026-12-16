/* Style reminder: vitality landing pages use large rounded imagery, decisive mature-reader typography, and a calm information-first commerce path. */
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, CircleAlert } from "lucide-react";
import { mensStories, storyPath } from "./Home";

export default function VitalityLanding() {
  const stories = mensStories.filter(story =>
    story.category.includes("중장년 활력관리")
  );


  return (
    <main className="vitality-page">
      <div className="vitality-hero">
        <div className="vitality-hero-inner">
          <Link href="/" className="story-back">
            <ArrowLeft size={17} /> 중년활력 정력원 홈
          </Link>
          <p className="eyebrow">MATURE VITALITY · JUNGNYEOKWON · 64 STORIES</p>
          <h1>
            중년남성건강 활력은
            <br />
            <em>생활의 균형</em>에서 시작됩니다.
          </h1>
          <p>
            음식·영양제·운동·수면·절주까지, 40~60대 남성이 자신의 리듬을 다시
            살펴볼 수 있도록 64편의 정보 글을 모았습니다.
          </p>
          <div className="vitality-hero-actions">
            <a href="#vitality-stories" className="primary-button">
              64편 둘러보기 <ArrowRight size={18} />
            </a>
            <a href="/#products" className="text-button">
              제품 안내 <ArrowRight size={16} />
            </a>
          </div>
          <nav
            className="vitality-quick-links"
            aria-label="활력관리 인기 주제 바로가기"
          >
            <span>빠른 주제</span>
            <a href="#vitality-topic-food">
              천연 음식 <ArrowRight size={15} />
            </a>
            <a href="#vitality-topic-supplement">
              영양제 <ArrowRight size={15} />
            </a>
            <a href="#vitality-topic-exercise">
              운동 <ArrowRight size={15} />
            </a>
            <a href="#vitality-topic-superfood">
              슈퍼푸드 <ArrowRight size={15} />
            </a>
          </nav>
        </div>
        <div className="vitality-hero-image">
          <img src={stories[0]?.image} alt={stories[0]?.imageAlt} />
        </div>
      </div>
      <section className="vitality-intro">
        <div>
          <span className="section-index">01</span>
          <h2>
            먼저 나에게 맞는
            <br />
            <em>관리의 순서</em>를 찾으세요.
          </h2>
        </div>
        <p>
          활력 저하는 한 가지 원인으로만 설명되지 않을 수 있습니다. 식사와
          움직임, 수면과 음주, 현재 복용 중인 약을 함께 점검하고 필요한 경우
          전문가와 상담하세요.
        </p>
      </section>
      <section id="vitality-stories" className="vitality-story-section">
        <div className="vitality-section-heading">
          <p className="eyebrow">64 PRACTICAL ARTICLES</p>
          <h2>
            오늘의 몸 상태에 맞춰
            <br />
            <em>한 편씩 읽어보세요.</em>
          </h2>
        </div>
        <div className="vitality-grid">
          {stories.map(story => {
            const index = mensStories.indexOf(story);
            const topicId = story.category.includes("천연 음식")
              ? "vitality-topic-food"
              : story.category.includes("영양제")
                ? "vitality-topic-supplement"
                : story.category.includes("운동")
                  ? "vitality-topic-exercise"
                  : story.category.includes("슈퍼푸드")
                    ? "vitality-topic-superfood"
                    : undefined;
            return (
              <Link
                className="vitality-card"
                href={storyPath(index)}
                id={topicId}
                key={story.title}
              >
                <div className="vitality-card-image">
                  <img src={story.image} alt={story.imageAlt} loading="lazy" />
                </div>
                <div className="vitality-card-copy">
                  <span>{story.category.replace("중장년 활력관리·", "")}</span>
                  <h3>{story.title}</h3>
                  <p>{story.excerpt}</p>
                  <b>
                    상세 읽기 <ArrowRight size={16} />
                  </b>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="vitality-safety">
        <CircleAlert size={20} />
        <p>
          <strong>정보 이용 안내</strong> 이 페이지는 건강 정보 제공 목적입니다.
          음식이나 영양제가 의약품을 대신하거나 특정 효과를 보장하지 않으며,
          비닉스·센트립처럼 의약품 성분이 포함될 수 있는 제품은 개인의 건강
          상태와 복용약을 확인한 뒤 의사 또는 약사와 상담하세요.
        </p>
      </section>
    </main>
  );
}
