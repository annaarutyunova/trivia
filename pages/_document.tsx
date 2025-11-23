import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="antialiased bg-[#0F172A] text-[#F8FAFC]">
        <div className="lg:w-[800px] m block m-auto px-[20px]">
          <Main />
          <NextScript />
        </div>
      </body>
    </Html>
  );
}
