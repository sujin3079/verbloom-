import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "상담자 소개 | 버블룸 심리상담소" };

const TAGS = ["우울", "불안", "스트레스", "대인관계", "자아/성격", "성인상담", "청소년상담"];

const CRED = [
  { title: "학력", items: ["숙명여자대학교 교육대학원 상담교육전공 졸업"] },
  {
    title: "경력",
    items: ["현) 마인드카페 심리케어센터 강남점 심리상담사", "전) 서울생명의전화 라임 상담사", "전) 오렌지카운슬러 심리상담사"],
  },
  { title: "자격", items: ["상담심리사 2급 (한국상담심리학회)", "임상심리사 2급", "청소년상담사 2급"] },
  {
    title: "학회 활동",
    items: ["한국상담학회 정회원", "한국상담심리학회 정회원", "한국상담심리교육복지학회 정회원"],
  },
];

export default function Counselor() {
  return (
    <div className="page">
      <div className="wrap">
        <Link className="back" href="/">
          ← 메인으로
        </Link>
        <div className="profile">
          <Image src="/images/counselor-2026.jpg" alt="여수진 상담사" width={366} height={540} priority />
          <h1>여수진 상담사</h1>
          <ul className="p-tags">
            {TAGS.map((t) => (
              <li key={t}>#{t}</li>
            ))}
          </ul>
        </div>
        <div className="blocks">
          {CRED.map((c) => (
            <div className="block" key={c.title}>
              <h2>{c.title}</h2>
              <div className="txt">
                <ul className="cred">
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
