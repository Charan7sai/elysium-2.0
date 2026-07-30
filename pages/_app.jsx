import Head from "next/head";
import "@/styles/globals.css";
import Layout from "@/components/layout/Layout";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Elysium 2.0</title>
        <meta
          name="description"
          content="Elysium 2.0 — Where innovation, technology, and creativity collide."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}
