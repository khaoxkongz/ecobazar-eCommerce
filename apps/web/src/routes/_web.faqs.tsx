import { Container, ContainerWrapper } from "@/components/container"
import { Icons } from "@/components/icons"
import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createFileRoute, Link } from "@tanstack/react-router"
import { HomeIcon, PlusIcon } from "lucide-react"
import { Accordion as AccordionPrimitive } from "radix-ui"

const items = [
  {
    id: "1",
    title: "What makes Origin UI different?",
    content:
      "Origin UI focuses on developer experience and performance. Built with TypeScript, it offers excellent type safety, follows accessibility standards, and provides comprehensive documentation with regular updates.",
  },
  {
    id: "2",
    title: "How can I customize the components?",
    content:
      "Use our CSS variables for global styling, or className and style props for component-specific changes. We support CSS modules, Tailwind, and dark mode out of the box.",
  },
  {
    id: "3",
    title: "Is Origin UI optimized for performance?",
    content:
      "Yes, with tree-shaking, code splitting, and minimal runtime overhead. Most components are under 5KB gzipped.",
  },
  {
    id: "4",
    title: "How accessible are the components?",
    content:
      "All components follow WAI-ARIA standards, featuring proper ARIA attributes, keyboard navigation, and screen reader support. Regular testing ensures compatibility with NVDA, VoiceOver, and JAWS.",
  },
]

export const Route = createFileRoute("/_web/faqs")({
  beforeLoad: () => ({ getTitle: () => "Faqs" }),
  component: RouteComponent,
  head: () => ({ meta: [{ title: "Faqs | Ecobazar eCommerce" }] }),
})

function RouteComponent() {
  return (
    <ContainerWrapper className="py-6 pb-0">
      <Container className="flex items-center gap-5">
        <div className="flex flex-col gap-4 md:basis-1/2">
          <div className="max-w-xl text-5xl font-bold">Welcome, Let's Talk About Our Ecobazar</div>

          <Accordion type="single" collapsible className="w-full space-y-2" defaultValue="1">
            {items.map((item) => (
              <AccordionItem
                value={item.id}
                key={item.id}
                className="data-[state=open]:border-primary has-focus-visible:border-ring has-focus-visible:ring-ring/50 has-focus-visible:ring-[3px] bg-muted data-[state=open]:bg-background rounded-md border px-4 py-1 outline-none last:border-b"
              >
                <AccordionPrimitive.Header className="flex">
                  <AccordionPrimitive.Trigger className="data-[state=open]:text-primary flex flex-1 items-center justify-between rounded-md py-2 text-left text-[15px] font-semibold leading-6 outline-none transition-all focus-visible:ring-0 [&>svg>path:last-child]:origin-center [&>svg>path:last-child]:transition-all [&>svg>path:last-child]:duration-200 [&[data-state=open]>svg>path:last-child]:rotate-90 [&[data-state=open]>svg>path:last-child]:opacity-0 [&[data-state=open]>svg]:rotate-180">
                    {item.title}
                    <PlusIcon
                      size={16}
                      className="pointer-events-none shrink-0 opacity-60 transition-transform duration-200"
                      aria-hidden="true"
                    />
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionContent className="text-muted-foreground pb-2">{item.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <picture className="md:basis-1/2">
          <img src="/faqs-illustration.png" alt="Faqs Illustration" width={741} height={808} />
        </picture>
      </Container>
    </ContainerWrapper>
  )
}
