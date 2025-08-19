import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hi there! My name is Mark Angelo Dela Cruz, and my hobbies are gaming and drawing. When it comes to music, I'm a big fan of OPM. My favorite food is rellenong bangus.Looking ahead, I see myself as an IT instructor in five years, teaching people about technology and helping them start a career in the field. Looking ahead, I see myself as an IT instructor in five years, teaching people about technology and helping them start a career in the field.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}