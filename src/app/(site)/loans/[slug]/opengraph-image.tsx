import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brand, loanCardPhrases, loanName, loanTypes } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${brand.name}: loan help in Assam and the Northeast`;

export function generateStaticParams() {
  return loanTypes.map((loan) => ({ slug: loan.slug }));
}

/**
 * Brand OG image (docs/ASSETS.md §6), 1200×630: #060607 with a soft gold wash,
 * the loan name in Instrument Serif with its italic gold word, the card's muted
 * line under it, the rhino mark in gold at the right (40% of the height), and
 * NORTHEAST MAGNATE in Geist Mono at the bottom left.
 */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loan = loanTypes.find((l) => l.slug === slug) ?? loanTypes[0];
  const [serif, serifItalic, mono, mark] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/InstrumentSerif-Regular.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/InstrumentSerif-Italic.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/GeistMono-Regular.ttf")),
    readFile(join(process.cwd(), "public/brand/mark.png")),
  ]);
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#060607",
          padding: "72px 80px",
          fontFamily: "Instrument Serif",
        }}
      >
        {/* Lamplight from the top, like the site's hero. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage:
              "radial-gradient(ellipse 55% 60% at 30% 0%, rgba(228,205,150,0.14), rgba(228,205,150,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 140,
            width: 480,
            height: 1,
            display: "flex",
            backgroundImage:
              "linear-gradient(to right, rgba(244,232,200,0), rgba(251,245,228,0.8), rgba(244,232,200,0))",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Geist Mono",
              fontSize: 20,
              letterSpacing: 3,
              color: "#B8B1A2",
              alignItems: "center",
            }}
          >
            <div style={{ width: 9, height: 9, background: "#E4CD96", marginRight: 16 }} />
            LOANS · ASSAM & THE NORTHEAST
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              // Long names (e.g. "Construction Equipment Loan") step down to fit.
              fontSize: loanName(loan).length > 22 ? 84 : 120,
              lineHeight: 1,
              letterSpacing: -2,
              color: "#F3EEE2",
            }}
          >
            <span>{loan.name.plain}&nbsp;</span>
            <span style={{ fontStyle: "italic", color: "#E4CD96" }}>{loan.name.accent}</span>
            {loan.name.after ? <span>&nbsp;{loan.name.after}</span> : null}
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 44, color: "#8F887B" }}>
            {loanCardPhrases[loan.slug] ?? loanName(loan)}
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse (Satori) renders plain <img>; next/image doesn't apply here. */}
        <img
          src={markSrc}
          alt=""
          width={232}
          height={252}
          style={{ position: "absolute", right: 96, top: 189 }}
        />

        <div
          style={{
            position: "absolute",
            left: 80,
            bottom: 56,
            display: "flex",
            fontFamily: "Geist Mono",
            fontSize: 20,
            letterSpacing: 6,
            color: "#E4CD96",
          }}
        >
          NORTHEAST MAGNATE
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
        { name: "Geist Mono", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}
