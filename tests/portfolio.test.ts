import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Page from "../src/app/page";

const html = renderToStaticMarkup(createElement(Page));

test("visitors can reach every main section from the navigation", () => {
  for (const id of ["about", "projects", "experience", "skills", "contact"]) {
    assert.match(html, new RegExp(`href="#${id}"`));
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test("visitors can contact Tai and download the CV", () => {
  assert.match(html, /href="mailto:taingovan97@gmail\.com"/);
  assert.match(html, /href="https:\/\/github\.com\/Taingovan97"/);
  assert.match(html, /href="\/TaiNgo_Go_Developer\.pdf"/);
  assert.match(html, /download/);
});

test("the CV-backed career and project details appear on the page", () => {
  for (const phrase of ["Rikkeisoft", "Viettel High Tech", "SYO", "Material Tracking System", "Enterprise File Management System", "Financial System Project"]) {
    assert.ok(html.includes(phrase), `${phrase} should appear`);
  }
});
