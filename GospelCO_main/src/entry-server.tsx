import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { services } from "./data/services";

export const ROUTES = [
  {
    path: "/",
    title: "GospelCO | Business Growth, Brand & Digital Strategy",
    description: "GospelCO helps Nigerian businesses grow through business strategy, marketing, brand identity, websites, video production and monthly creative partnerships."
  },
  {
    path: "/services/video-production-editing-retainer",
    title: "Video Production & Editing Retainer | GospelCO",
    description: "Monthly video editing and production support for businesses that want consistent content."
  },
  ...services.map((service) => ({
    path: service.path,
    title: service.name + " | GospelCO",
    description: service.intro
  }))
];

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}
