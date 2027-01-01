import { afterEach, beforeEach, expect, test } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import App from "./App";
import { multiLangText } from "./lib/multiLang";

const renderAt = (path) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </HelmetProvider>
  );

const keysOf = (value, path = "") =>
  value && typeof value === "object"
    ? Object.entries(value).flatMap(([k, v]) => keysOf(v, `${path}.${k}`))
    : [path];

beforeEach(() => localStorage.clear());
afterEach(cleanup);

test("every language has the same texts", () => {
  expect(keysOf(multiLangText.en)).toEqual(keysOf(multiLangText.he));
  expect(keysOf(multiLangText.ko)).toEqual(keysOf(multiLangText.he));
});

test("switching language sets the page direction and survives a refresh", () => {
  const { unmount } = renderAt("/projects");
  const { lang, dir } = document.documentElement;
  expect([lang, dir]).toEqual(["he", "rtl"]);

  fireEvent.click(screen.getByRole("button", { name: /^EN/ }));
  expect(document.documentElement.dir).toBe("ltr");
  unmount();

  renderAt("/projects");
  expect(document.documentElement.lang).toBe("en");
  expect(screen.getByText(multiLangText.en.portfolioContent.korea_h1)).toBeTruthy();
});

test("an unknown saved language falls back to Hebrew", () => {
  localStorage.setItem("lang", "toString");
  renderAt("/home");
  expect(document.documentElement.lang).toBe("he");
});

test("About photos are not links", () => {
  renderAt("/about");
  const photo = screen.getByAltText(multiLangText.he.aboutContent.aboutMe);
  expect(photo.closest("a")).toBeNull();
});

test("contact links are named and the email address is valid", () => {
  renderAt("/contact");
  for (const name of ["Instagram", "Facebook", "LinkedIn", /^Phone/, /^KakaoTalk/]) {
    expect(screen.getByRole("link", { name })).toBeTruthy();
  }
  expect(screen.getByRole("link", { name: /^Email/ }).getAttribute("href"))
    .toBe("mailto:Navekh.kim@gmail.com");
});

test.each([
  ["/", "/home"],
  ["/home", "/home"],
  ["/projects", "/projects"],
  ["/about", "/about"],
  ["/contact", "/contact"],
  ["/no/such/page", "/404"],
])("%s opens %s", (path, expected) => {
  window.history.replaceState(null, "", path);
  render(
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  );
  expect(window.location.pathname).toBe(expected);
});
