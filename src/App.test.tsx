import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("framer-motion", () => {
  const ReactLib = require("react");
  const filterMotionProps = (props: Record<string, unknown>) => {
    const filtered: Record<string, unknown> = {};
    Object.keys(props).forEach((key) => {
      if (
        !key.startsWith("while") &&
        !key.startsWith("animate") &&
        !key.startsWith("initial") &&
        !key.startsWith("exit") &&
        !key.startsWith("transition") &&
        !key.startsWith("viewport") &&
        key !== "variants"
      ) {
        filtered[key] = props[key];
      }
    });
    return filtered;
  };
  const create = (tag: string) =>
    ReactLib.forwardRef(
      (props: Record<string, unknown>, ref: React.Ref<HTMLElement>) =>
        ReactLib.createElement(tag, { ...filterMotionProps(props), ref })
    );
  return {
    motion: {
      div: create("div"),
      section: create("section"),
      header: create("header"),
      a: create("a"),
      button: create("button"),
      span: create("span"),
      img: create("img"),
      article: create("article"),
      p: create("p"),
    },
    AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
  };
});

test("affiche le titre de l ecole", () => {
  render(<App />);
  const title = screen.getAllByText(/Eclat Danse/i)[0];
  expect(title).toBeInTheDocument();
});
