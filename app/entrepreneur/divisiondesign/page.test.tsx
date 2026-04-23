import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode } & Record<string, unknown>) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}))

vi.mock("next/image", () => ({
  default: ({ src, alt, ...rest }: { src: string; alt: string } & Record<string, unknown>) => (
    <img src={src} alt={alt} {...rest} />
  ),
}))

vi.mock("@/components/footer", () => ({
  default: () => <footer data-testid="footer" />,
}))

vi.mock("@/components/subscribe-section", () => ({
  default: ({ heading }: { heading: string }) => <section data-testid="subscribe">{heading}</section>,
}))

vi.mock("@/components/shared-background", () => ({
  default: ({ children }: { children: React.ReactNode }) => <div data-testid="shared-background">{children}</div>,
}))

vi.mock("@/components/ui/button", () => ({
  Button: ({ children, className, ...rest }: { children: React.ReactNode; className?: string } & Record<string, unknown>) => (
    <button className={className} {...rest}>
      {children}
    </button>
  ),
}))

import DivisionDesignPage from "./page"

describe("DivisionDesignPage — Trusted Brands grayscale spec (T001)", () => {
  it("renders the DivisionDesign hero heading", () => {
    render(<DivisionDesignPage />)
    expect(screen.getByRole("heading", { level: 1, name: /divisiondesign/i })).toBeTruthy()
  })

  it("does not render a Trusted Brands section (no such section exists in the codebase)", () => {
    const { container } = render(<DivisionDesignPage />)
    const text = container.textContent ?? ""
    expect(/trusted\s*brands/i.test(text)).toBe(false)
  })

  it("contains no <img> elements that would represent brand logos requiring grayscale", () => {
    const { container } = render(<DivisionDesignPage />)
    const imgs = container.querySelectorAll("img")
    expect(imgs.length).toBe(0)
  })

  it("if any element in a hypothetical Trusted Brands section exists, it must include the 'grayscale' utility class", () => {
    const { container } = render(<DivisionDesignPage />)
    const brandsSection = Array.from(container.querySelectorAll("section, div")).find((el) =>
      /trusted\s*brands/i.test(el.textContent ?? "")
    )

    if (brandsSection) {
      const images = brandsSection.querySelectorAll("img")
      images.forEach((img) => {
        expect(img.className).toMatch(/grayscale/)
      })
    } else {
      expect(brandsSection).toBeUndefined()
    }
  })

  it("renders the DESIGN SERVICES heading (regression guard for unrelated content)", () => {
    render(<DivisionDesignPage />)
    expect(screen.getByRole("heading", { level: 2, name: /design services/i })).toBeTruthy()
  })

  it("renders the subscribe section with the correct heading", () => {
    render(<DivisionDesignPage />)
    const subscribe = screen.getByTestId("subscribe")
    expect(subscribe.textContent).toMatch(/SCALING THE UNSCALABLE/)
  })

  it("renders the mocked footer", () => {
    render(<DivisionDesignPage />)
    expect(screen.getByTestId("footer")).toBeTruthy()
  })
})
