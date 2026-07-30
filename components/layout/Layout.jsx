import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[length:60px_60px] opacity-100"
        style={{
          backgroundImage: `
            linear-gradient(rgba(166, 99, 204, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(166, 99, 204, 0.04) 1px, transparent 1px)
          `,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-40"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none fixed -right-[200px] -top-[200px] z-0 h-[600px] w-[600px] rounded-full bg-purple-primary/10 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed bottom-[20%] -left-[150px] z-0 h-[400px] w-[400px] rounded-full bg-cyan-neon/10 blur-[100px]"
        aria-hidden
      />

      <Navbar />
      <main className="relative z-[1]">{children}</main>
      <Footer />
    </>
  );
}
