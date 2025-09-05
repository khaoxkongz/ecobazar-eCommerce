import { cn } from "@/lib/utils"
import { Card, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"

function FeatureSection({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("relative", className)} {...props}>
      <div className="container overflow-hidden">
        <section className="theme-container grid grid-cols-4 gap-6 border-b">
          <div className="text-muted-foreground space-y-4 py-4">
            <img src="/shipping-icon.png" alt="Shipping Icon" width={72} height={72} className="mx-auto" />

            <div className="text-center">
              <p className="text-lg font-semibold">Free Shipping</p>
              <p className="text-sm">Free shipping with discount</p>
            </div>
          </div>
          <div className="text-muted-foreground space-y-4 py-4">
            <img src="/support-icon.png" alt="Shipping Icon" width={72} height={72} className="mx-auto" />

            <div className="text-center">
              <p className="text-lg font-semibold">Great Support 24/7</p>
              <p className="text-sm">Instant access to Contact</p>
            </div>
          </div>
          <div className="border-primary text-muted-foreground space-y-4 border-b-2 py-4">
            <img src="/handbag-icon.png" alt="Shipping Icon" width={72} height={72} className="mx-auto" />

            <div className="text-center">
              <p className="text-lg font-semibold">100% Secure Payment</p>
              <p className="text-sm">We ensure your money is save</p>
            </div>
          </div>
          <div className="text-muted-foreground space-y-4 py-4">
            <img src="/box-icon.png" alt="Shipping Icon" width={72} height={72} className="mx-auto" />

            <div className="text-center">
              <p className="text-lg font-semibold">Money-Back Guarantee</p>
              <p className="text-sm">30 days money-back</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

function SecondaryFeatureSection({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("bg-secondary-foreground relative", className)} {...props}>
      <div className="container-wrapper">
        <div className="container my-auto size-full overflow-hidden">
          <section className="my-auto grid size-full grid-cols-4 gap-2.5">
            <Card className="bg-primary/20 border-none py-10 text-center">
              <CardHeader>
                <CardTitle className="text-primary text-5xl font-light">37+</CardTitle>
                <CardDescription className="text-primary-foreground text-lg font-normal">
                  Years of Hard Work
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-primary/20 border-none py-10 text-center">
              <CardHeader>
                <CardTitle className="text-primary text-5xl font-light">500k+</CardTitle>
                <CardDescription className="text-primary-foreground text-lg font-normal">
                  Happy Customer
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-primary/20 border-none py-10 text-center">
              <CardHeader>
                <CardTitle className="text-primary text-5xl font-light">28</CardTitle>
                <CardDescription className="text-primary-foreground text-lg font-normal">
                  Qualified Team Member
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-primary/20 border-none py-10 text-center">
              <CardHeader>
                <CardTitle className="text-primary text-5xl font-light">750+</CardTitle>
                <CardDescription className="text-primary-foreground text-lg font-normal">
                  Monthly Orders
                </CardDescription>
              </CardHeader>
            </Card>
          </section>
        </div>
      </div>
    </div>
  )
}

export { FeatureSection, SecondaryFeatureSection }
