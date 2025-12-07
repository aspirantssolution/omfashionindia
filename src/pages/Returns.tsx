import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RefreshCw, CheckCircle, XCircle, HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Returns = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      
      <main>
        {/* Header */}
        <section className="bg-secondary py-12 md:py-16">
          <div className="container-wide">
            <h1 className="section-title text-center">Returns & Exchanges</h1>
            <p className="text-muted-foreground text-center mt-4 max-w-2xl mx-auto">
              Easy returns and exchanges within 7 days of delivery
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-wide max-w-4xl">
            {/* Return Process Steps */}
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              {[
                { step: "1", title: "Request", desc: "Initiate return within 7 days" },
                { step: "2", title: "Pack", desc: "Keep original tags & packaging" },
                { step: "3", title: "Ship", desc: "Free pickup from your address" },
                { step: "4", title: "Refund", desc: "Get refund in 5-7 days" },
              ].map((item, index) => (
                <div key={item.step} className="text-center relative">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary text-primary-foreground 
                                flex items-center justify-center font-display text-xl font-semibold">
                    {item.step}
                  </div>
                  <h3 className="font-medium mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-6 left-[60%] w-[80%] h-0.5 bg-border" />
                  )}
                </div>
              ))}
            </div>

            {/* Eligible / Not Eligible */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <h3 className="font-display text-lg font-medium">Eligible for Return</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Items with original tags attached</li>
                  <li>• Unworn, unwashed items</li>
                  <li>• Items in original packaging</li>
                  <li>• Returns requested within 7 days</li>
                  <li>• Defective or damaged items</li>
                  <li>• Wrong size delivered</li>
                </ul>
              </div>

              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <XCircle className="h-5 w-5 text-destructive" />
                  <h3 className="font-display text-lg font-medium">Not Eligible</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Items without original tags</li>
                  <li>• Worn, washed or altered items</li>
                  <li>• Customized or personalized items</li>
                  <li>• Sale items marked "Final Sale"</li>
                  <li>• Returns after 7 days</li>
                  <li>• Items damaged by customer</li>
                </ul>
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none mb-12">
              <h2 className="font-display text-2xl font-medium mt-8 mb-4">Return Policy Details</h2>
              <p className="text-muted-foreground">
                We want you to love your purchase! If you're not completely satisfied, you can 
                return or exchange items within 7 days of delivery. Here's everything you need to know:
              </p>

              <h3 className="font-display text-xl font-medium mt-6 mb-3">How to Initiate a Return</h3>
              <ol className="text-muted-foreground space-y-2">
                <li>1. Email us at returns@example.com with your order number</li>
                <li>2. Include reason for return and photos if item is defective</li>
                <li>3. We'll send you a return confirmation within 24 hours</li>
                <li>4. Our courier partner will pick up the item from your address</li>
              </ol>

              <h3 className="font-display text-xl font-medium mt-6 mb-3">Refund Process</h3>
              <p className="text-muted-foreground">
                Once we receive and inspect your return, we'll process your refund within 5-7 business days. 
                Refunds will be credited to the original payment method.
              </p>
              <ul className="text-muted-foreground space-y-1">
                <li>• Credit/Debit Card: 5-7 business days</li>
                <li>• UPI/Net Banking: 3-5 business days</li>
                <li>• Store Credit: Instant (on request)</li>
              </ul>

              <h3 className="font-display text-xl font-medium mt-6 mb-3">Exchanges</h3>
              <p className="text-muted-foreground">
                Need a different size or color? We're happy to exchange! Exchanges are subject to 
                availability. If the desired item is not available, we'll process a full refund.
              </p>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="font-display text-2xl font-medium mb-6 flex items-center gap-2">
                <HelpCircle className="h-6 w-6 text-primary" />
                Frequently Asked Questions
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {[
                  {
                    q: "Can I return a sale item?",
                    a: "Items marked 'Final Sale' cannot be returned. Regular sale items can be returned within 7 days for store credit only."
                  },
                  {
                    q: "Do I have to pay for return shipping?",
                    a: "Return shipping is free for defective items and wrong deliveries. For change of mind returns, a ₹99 shipping fee will be deducted from your refund."
                  },
                  {
                    q: "Can I exchange for a different product?",
                    a: "Yes! You can exchange for any product of equal or greater value. You'll need to pay the difference for higher-priced items."
                  },
                  {
                    q: "What if my item arrived damaged?",
                    a: "Please email us within 24 hours of delivery with photos of the damage. We'll arrange a free pickup and send a replacement or full refund."
                  },
                  {
                    q: "Can I cancel my order?",
                    a: "Orders can be cancelled within 2 hours of placement for a full refund. After that, please wait for delivery and initiate a return."
                  }
                ].map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Returns;