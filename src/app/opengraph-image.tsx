import { ImageResponse } from "next/og";
import { siteCopy } from "@/content/site";

export const alt = siteCopy.global.brandName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#012815",
          color: "#FCF4E3",
          padding: "80px",
        }}
      >
        <svg width="150" height="140" viewBox="0 0 807 752" fill="#FCF4E3">
          <path d="M0 0H807V752H720V267L540 87H0Z" />
          <path d="M0 187H516L642 313V752H555V394L418 257H0Z" />
          <path d="M0 347H388L473 432V752H386V523L280 417H0Z" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ fontSize: "84px", letterSpacing: "-0.03em" }}>
            {siteCopy.global.brandName}
          </div>
          <div style={{ fontSize: "34px", color: "#B2D0B2" }}>
            {siteCopy.global.seo.ogTagline}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
