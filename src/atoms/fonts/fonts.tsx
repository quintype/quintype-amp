import React from "react";
import { Helmet } from "react-helmet";
import { withStoryAndConfig } from "../../context";

export const FontsBase = ({ config }) => {
  const fontCss = config?.opts?.featureConfig?.fontCss;
  const hasFontCss = typeof fontCss === "string" && fontCss.trim().length > 0;
  const { primary, secondary } = config?.ampConfig?.fonts || {};

  return (
    <Helmet>
      <link rel="preconnect dns-prefetch" href="https://fonts.gstatic.com" crossorigin="anonymous" />
      {hasFontCss && <style>{fontCss}</style>}
      {!hasFontCss && primary?.url && (
        <link
          rel="stylesheet"
          crossorigin="anonymous"
          href={`https://fonts.googleapis.com/css?family=${primary.url}&display=swap`}
        />
      )}
      {!hasFontCss && secondary?.url && (
        <link
          rel="stylesheet"
          crossorigin="anonymous"
          href={`https://fonts.googleapis.com/css?family=${secondary.url}&display=swap`}
        />
      )}
    </Helmet>
  );
};

export const Fonts = withStoryAndConfig(FontsBase);
