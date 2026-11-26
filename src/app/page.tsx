// app/page.tsx
import React from "react";
import WaterfallCard, { Waterfall } from "../app/Components/WaterfallCard";

const waterfalls: Waterfall[] = [
  {
    id: 1,
    name: "น้ำตกห้วยแม่ขมิ้น",
    province: "กาญจนบุรี",
    tiers: 7,
    openHours: "08.00 - 17.00 น.",
    description:
      "น้ำตกชื่อดังในอุทยานแห่งชาติเขื่อนศรีนครินทร์ มีต้นน้ำจากเทือกเขากะลา ไหลลดหลั่นลงมาตามชั้นหินปูน 7 ชั้น ท่ามกลางป่าดิบเขาที่ร่มรื่นและสวยงามตลอดปี",
    imageUrl:
      "https://images.unsplash.com/photo-1660479123634-2c700dfbbbdb?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "น้ำตกเอราวัณ",
    province: "กาญจนบุรี",
    tiers: 7,
    openHours: "07.30 - 16.30 น.",
    description:
      "น้ำตกขนาดใหญ่ที่มีสายน้ำสีเขียวมรกตใสสะอาด แบ่งออกเป็น 7 ชั้น ระยะทางประมาณ 1,500 เมตร โดยชั้นบนสุดมีลักษณะคล้ายหัวช้างเอราวัณสามเศียร",
    imageUrl:
      "https://images.unsplash.com/photo-1546587348-d12660c30c50?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "น้ำตกพลิ้ว",
    province: "จันทบุรี",
    tiers: 3,
    openHours: "08.00 - 16.00 น.",
    description:
      "น้ำตกขนาดใหญ่ในอุทยานแห่งชาติน้ำตกพลิ้ว มีสายน้ำใสไหลเย็นตลอดปี เต็มไปด้วยฝูงปลาพลวงหิน และเป็นที่ตั้งของสถูปพระนางเรือล่มอันทรงคุณค่าทางประวัติศาสตร์",
    imageUrl:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80",
  },
];

export default function WaterfallListPage() {
  return (
    <main
      style={{
        maxWidth: "820px",
        margin: "0 auto",
        padding: "32px 24px",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "8px", color: "white" }}>
        แนะนำน้ำตกสวยในประเทศไทย
      </h1>
      <p style={{ textAlign: "center", marginBottom: "32px", color: "white" }}>
        น้ำตกที่เที่ยวแนะนำ
      </p>

      {waterfalls.map((item) => (
        <WaterfallCard key={item.id} waterfall={item} />
      ))}
    </main>
  );
}