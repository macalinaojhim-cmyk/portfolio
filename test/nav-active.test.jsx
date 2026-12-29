import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import App from "../src/App.jsx";

// The closed mobile drawer is marked `inert`, so Testing Library's role
// queries (correctly) exclude it. We assert active state directly on the
// rendered `.nav-item` anchors instead — both the desktop sidebar and the
// (inert) mobile drawer copies are present in the DOM.
function renderAt(pathname) {
  window.history.replaceState({}, "", pathname);
  const utils = render(<App />);
  return utils;
}

function navItems(container) {
  return Array.from(container.querySelectorAll(".nav-item"));
}

function itemFor(container, label) {
  return navItems(container).filter((a) => a.textContent.trim() === label);
}

function isActive(el) {
  return el.className.split(/\s+/).includes("active");
}

function actives(container) {
  return navItems(container).filter(isActive);
}

beforeEach(() => {
  cleanup();
  window.scrollTo(0, 0);
});

describe("navigation active state is route-driven", () => {
  const cases = [
    ["/", "Home"],
    ["/projects", "Projects"],
    ["/skills", "Skills"],
    ["/about", "About"],
    ["/education", "Education"],
    ["/contact", "Contact"],
  ];

  for (const [path, expected] of cases) {
    it(`highlights "${expected}" on route ${path}`, () => {
      const { container } = renderAt(path);
      const copies = itemFor(container, expected);
      expect(copies.length).toBe(2); // desktop sidebar + mobile drawer
      expect(copies.every(isActive)).toBe(true);
    });
  }

  it("exactly one nav item (×2 copies) is active per route", () => {
    const { container } = renderAt("/about");
    const aboutActive = itemFor(container, "About").filter(isActive);
    expect(aboutActive.length).toBe(2);
    expect(actives(container).length).toBe(2);
    expect(itemFor(container, "Home").some(isActive)).toBe(false);
    expect(itemFor(container, "Contact").some(isActive)).toBe(false);
  });
});

describe("homepage scrolling must NOT change the active item", () => {
  it("Home stays active while scrolling (no scroll-spy)", () => {
    const { container } = renderAt("/");
    expect(itemFor(container, "Home").every(isActive)).toBe(true);
    expect(itemFor(container, "About").some(isActive)).toBe(false);

    for (let y = 0; y <= 5000; y += 250) {
      Object.defineProperty(window, "scrollY", { value: y, configurable: true });
      window.innerHeight = 800;
      Object.defineProperty(document.documentElement, "scrollHeight", {
        value: 6000,
        configurable: true,
      });
      fireEvent.scroll(window);
    }

    // Still Home, never flipped to About/Contact/etc.
    expect(itemFor(container, "Home").every(isActive)).toBe(true);
    expect(itemFor(container, "About").some(isActive)).toBe(false);
    expect(itemFor(container, "Contact").some(isActive)).toBe(false);
  });
});

describe("client-side navigation + browser back/forward", () => {
  it("clicking a nav link updates the active item", () => {
    const { container } = renderAt("/");
    expect(itemFor(container, "Home").every(isActive)).toBe(true);

    const projects = itemFor(container, "Projects")[0];
    fireEvent.click(projects);

    expect(window.location.pathname).toBe("/projects");
    expect(itemFor(container, "Projects").every(isActive)).toBe(true);
    expect(itemFor(container, "Home").some(isActive)).toBe(false);
  });

  it("popstate (back/forward) updates the active item", () => {
    const { container } = renderAt("/skills");
    expect(itemFor(container, "Skills").every(isActive)).toBe(true);

    window.history.pushState({}, "", "/contact");
    act(() => {
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(itemFor(container, "Contact").every(isActive)).toBe(true);

    window.history.pushState({}, "", "/skills");
    act(() => {
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(itemFor(container, "Skills").every(isActive)).toBe(true);
  });
});

describe("accessibility: aria-current reflects the active item", () => {
  it("sets aria-current=page on the active nav items (both copies)", () => {
    const { container } = renderAt("/education");
    const active = itemFor(container, "Education").filter(
      (a) => a.getAttribute("aria-current") === "page"
    );
    expect(active.length).toBe(2);
  });
});
