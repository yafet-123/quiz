import "../styles/globals.css";
import Head from "next/head";
import Layout from '../components/layout/layout';
import { SessionProvider } from "next-auth/react";
import { Aurora } from "../components/common/Aurora";

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  return (
    <>
      <Head>
        <meta
          name="google-site-verification"
          content="EdNIbhIGH3pGVRlOBbQ3t1oo85c5u6coSjgAV6EYiak"
        />
      </Head>
      <Aurora />
      <SessionProvider session={session}>
        <Layout session={session} pageProps={pageProps}>
          <Component {...pageProps} />
        </Layout>
      </SessionProvider>
    </>
  );
}
