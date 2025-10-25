import Head from "next/head"
import Header from "@/components/Header"
import MainSection from "@/components/MainSection"
import FeaturesSection from "@/components/FeatureSection"
import RankSection from "@/components/PrevRank"
import IntroduceSection from "@/components/StepSection"
import Footer from "@/components/Footer"
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticPropsContext } from "next";

export default function Home() {
  return (
    <>
      <Head>
        <title>Sentinel Project</title>
        <meta name="description" content="Experience the ultimate gaming adventure" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="min-h-screen bg-black">
        <Header />
        <MainSection />
        <FeaturesSection />
        <IntroduceSection />
        <RankSection />
        <Footer />
      </main>
    </>
  )
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? "en", ["common"])),
    },
  };
}
