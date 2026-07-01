import React from "react";
import { Helmet } from "react-helmet-async";
import { useLanguage } from "@/contexts/LanguageContext";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
}

const SEO: React.FC<SEOProps> = ({ title, description, canonical }) => {
  const { language } = useLanguage();
  
  return (
    <Helmet htmlAttributes={{ lang: language }}>
      <title>{`${title} | Zoony Group`}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:title" content={`${title} | Zoony Group`} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={`${title} | Zoony Group`} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default SEO;
