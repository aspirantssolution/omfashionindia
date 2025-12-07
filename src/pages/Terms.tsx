import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      
      <main>
        {/* Header */}
        <section className="bg-secondary py-12 md:py-16">
          <div className="container-wide">
            <h1 className="section-title text-center">Terms of Service</h1>
            <p className="text-muted-foreground text-center mt-4">
              Last updated: December 2024
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-wide max-w-4xl">
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="lead text-foreground">
                Welcome to our website. By accessing or using our services, you agree to be 
                bound by these Terms of Service.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing and using this website, you accept and agree to be bound by the 
                terms and provisions of this agreement. If you do not agree to abide by these 
                terms, please do not use this website.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                2. Products and Services
              </h2>
              <p>
                All products displayed on our website are subject to availability. We reserve 
                the right to:
              </p>
              <ul>
                <li>Limit quantities of any products</li>
                <li>Discontinue any product at any time</li>
                <li>Refuse any order</li>
                <li>Modify product descriptions and prices</li>
              </ul>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                3. Pricing and Payment
              </h2>
              <p>
                All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes. 
                We accept various payment methods including credit cards, debit cards, UPI, and 
                net banking.
              </p>
              <p>
                We reserve the right to change prices without notice. The price at the time of 
                order placement will be the price charged.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                4. Order Acceptance
              </h2>
              <p>
                Your order is an offer to buy. We reserve the right to refuse or cancel any 
                order for any reason, including:
              </p>
              <ul>
                <li>Product unavailability</li>
                <li>Pricing errors</li>
                <li>Suspected fraud</li>
                <li>Violation of these terms</li>
              </ul>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                5. Shipping and Delivery
              </h2>
              <p>
                We aim to deliver within the estimated timeframe but cannot guarantee specific 
                delivery dates. Delays may occur due to factors beyond our control.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                6. Returns and Refunds
              </h2>
              <p>
                Please refer to our Returns & Exchanges page for detailed information about 
                our return policy.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                7. Intellectual Property
              </h2>
              <p>
                All content on this website, including images, text, logos, and designs, is 
                our property and protected by copyright laws. You may not reproduce, distribute, 
                or use any content without our written permission.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                8. User Accounts
              </h2>
              <p>
                When you create an account, you agree to:
              </p>
              <ul>
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your account</li>
                <li>Accept responsibility for all activities under your account</li>
                <li>Notify us immediately of any unauthorized use</li>
              </ul>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                9. Prohibited Activities
              </h2>
              <p>You agree not to:</p>
              <ul>
                <li>Use the website for any unlawful purpose</li>
                <li>Attempt to gain unauthorized access</li>
                <li>Interfere with the website's operation</li>
                <li>Submit false or misleading information</li>
                <li>Engage in fraudulent activities</li>
              </ul>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                10. Limitation of Liability
              </h2>
              <p>
                We shall not be liable for any indirect, incidental, special, or consequential 
                damages arising from the use of our website or products.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                11. Indemnification
              </h2>
              <p>
                You agree to indemnify and hold us harmless from any claims, damages, or 
                expenses arising from your use of the website or violation of these terms.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                12. Governing Law
              </h2>
              <p>
                These terms shall be governed by the laws of India. Any disputes shall be 
                subject to the exclusive jurisdiction of the courts in Jaipur, Rajasthan.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                13. Changes to Terms
              </h2>
              <p>
                We reserve the right to modify these terms at any time. Changes will be 
                effective immediately upon posting. Your continued use of the website 
                constitutes acceptance of the modified terms.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4 text-foreground">
                14. Contact Information
              </h2>
              <p>
                For questions about these Terms of Service, please contact us:
              </p>
              <ul>
                <li>Email: legal@example.com</li>
                <li>Phone: +91 98765 43210</li>
                <li>Address: 123 Fashion Street, Jaipur, Rajasthan 302001</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;