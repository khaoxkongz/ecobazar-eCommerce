import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, MessageSquareIcon, TagIcon, UserRoundIcon } from "lucide-react"

function BlogSection({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("container-wrapper bg-secondary", className)} {...props}>
      <div className="container overflow-hidden">
        <section className="theme-container flex flex-col items-center justify-center gap-10">
          <div className="flex flex-col items-center justify-center gap-px">
            <div className="text-primary text-sm">Blog</div>
            <div className="text-4xl font-semibold">Latest News</div>
          </div>

          <div className="grid grid-cols-3 gap-5">
            <div className="shadow-xs bg-card relative overflow-hidden rounded-xl border transition-all">
              <picture className="relative size-full">
                <img src="/blog-left-picture.png" alt="Blog Left Picture" width={424} height={324} />

                <Badge variant="secondary" className="absolute bottom-2 left-2">
                  <div className="flex flex-col gap-px">
                    <div className="text-base">18</div>
                    <div className="text-muted-foreground">Nov</div>
                  </div>
                </Badge>
              </picture>

              <div className="flex flex-col gap-2.5 px-4 py-6">
                <div className="flex gap-4">
                  <Badge variant="outline">
                    <TagIcon />
                    Food
                  </Badge>
                  <Badge variant="outline">
                    <UserRoundIcon />
                    By Admin
                  </Badge>
                  <Badge variant="outline">
                    <MessageSquareIcon />
                    65 Comments
                  </Badge>
                </div>

                <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

                <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                  <span>Read More</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>

            <div className="shadow-xs bg-card overflow-hidden rounded-xl border transition-all">
              <picture className="relative size-full">
                <img src="/blog-center-picture.png" alt="Blog Center Picture" width={424} height={324} />

                <Badge variant="secondary" className="absolute bottom-2 left-2">
                  <div className="flex flex-col gap-px">
                    <div className="text-base">23</div>
                    <div className="text-muted-foreground">Jan</div>
                  </div>
                </Badge>
              </picture>

              <div className="flex flex-col gap-2.5 px-4 py-6">
                <div className="flex gap-4">
                  <Badge variant="outline">
                    <TagIcon />
                    Food
                  </Badge>
                  <Badge variant="outline">
                    <UserRoundIcon />
                    By Admin
                  </Badge>
                  <Badge variant="outline">
                    <MessageSquareIcon />
                    65 Comments
                  </Badge>
                </div>

                <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

                <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                  <span>Read More</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>

            <div className="shadow-xs bg-card overflow-hidden rounded-xl border transition-all">
              <picture className="relative size-full">
                <img src="/blog-right-picture.png" alt="Blog Right Picture" width={424} height={324} />

                <Badge variant="secondary" className="absolute bottom-2 left-2">
                  <div className="flex flex-col gap-px">
                    <div className="text-base">18</div>
                    <div className="text-muted-foreground">Nov</div>
                  </div>
                </Badge>
              </picture>

              <div className="flex flex-col gap-2.5 px-4 py-6">
                <div className="flex gap-4">
                  <Badge variant="outline">
                    <TagIcon />
                    Food
                  </Badge>
                  <Badge variant="outline">
                    <UserRoundIcon />
                    By Admin
                  </Badge>
                  <Badge variant="outline">
                    <MessageSquareIcon />
                    65 Comments
                  </Badge>
                </div>

                <div>Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.</div>

                <Link to="/" className={cn(buttonVariants({ variant: "ghost" }), "w-fit text-base has-[>svg]:px-0")}>
                  <span>Read More</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export { BlogSection }
