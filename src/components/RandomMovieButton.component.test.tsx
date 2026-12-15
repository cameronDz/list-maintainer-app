import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MediaFormat } from "../App.constants";
import { MediaItem } from "../App.types";
import RandomMovieButtonComponent from "./RandomMovieButton.component";

const movie = (title: string, mediaFormat: MediaFormat): MediaItem => ({
  author: "",
  hasConsumed: false,
  id: title,
  mediaFormat,
  notes: "",
  priority: 0,
  title,
});

describe("RandomMovieButtonComponent", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("picks the last movie when Math.random is near 1 instead of reading past the end", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.999);
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    const items = [movie("First", MediaFormat.MOVIE__DVD), movie("Last", MediaFormat.MOVIE__BLUERAY)];

    render(<RandomMovieButtonComponent items={items} />);
    fireEvent.click(screen.getByRole("button"));

    expect(alertSpy).toHaveBeenCalledWith("Movie: Last (Bluray)");
  });

  it("renders nothing when there are no unwatched movies", () => {
    render(<RandomMovieButtonComponent items={[]} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
